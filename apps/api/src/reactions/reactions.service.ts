import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';
import { RedisService } from '../redis/redis.service';
import { RealtimeGateway } from '../realtime/realtime.gateway';
import { ArenaFlipService } from '../characters/arena-flip.service';
import { CreateReactionDto } from './dto/create-reaction.dto';

const MAX_REACTIONS_PER_HOUR = 200;

@Injectable()
export class ReactionsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly redis: RedisService,
    private readonly realtime: RealtimeGateway,
    private readonly arenaFlip: ArenaFlipService,
  ) {}

  async create(dto: CreateReactionDto, ip: string) {
    const character = await this.prisma.character.findUnique({
      where: { slug: dto.characterSlug, active: true },
    });
    if (!character) throw new NotFoundException('Character not found');

    const allowed = await this.redis.checkRateLimit(ip, dto.characterSlug, MAX_REACTIONS_PER_HOUR);
    if (!allowed) throw new ForbiddenException('Rate limit exceeded');

    this.prisma.reaction
      .create({
        data: {
          characterId: character.id,
          type: dto.type as any,
          count: dto.count,
          ip,
        },
      })
      .catch(() => {});

    const newTotal = await this.redis.incrementReaction(dto.characterSlug, dto.type, dto.count);
    await this.redis.updateRanking(character.arena as any, dto.characterSlug, dto.count);

    this.realtime.emitReactionUpdate({
      characterSlug: dto.characterSlug,
      type: dto.type,
      delta: dto.count,
      total: newTotal,
    });

    // Check for arena flip asynchronously — don't block the response
    this.arenaFlip.checkAndFlip(dto.characterSlug).catch(() => {});

    return { ok: true, newTotal };
  }
}
