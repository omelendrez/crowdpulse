import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';
import { RedisService } from '../redis/redis.service';
import { RealtimeGateway } from '../realtime/realtime.gateway';
import {
  POSITIVE_REACTIONS,
  NEGATIVE_REACTIONS,
  FLIP_THRESHOLD_VILLAIN,
  FLIP_THRESHOLD_HERO,
  FLIP_MIN_REACTIONS,
} from '@crowdpulse/shared';

@Injectable()
export class ArenaFlipService {
  private readonly logger = new Logger(ArenaFlipService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly redis: RedisService,
    private readonly realtime: RealtimeGateway,
  ) {}

  async checkAndFlip(characterSlug: string): Promise<void> {
    const character = await this.prisma.character.findUnique({
      where: { slug: characterSlug },
    });
    if (!character || character.arenaLocked) return;

    const counts = await this.redis.getReactionCounts(characterSlug);
    const positiveCount = POSITIVE_REACTIONS.reduce((s, t) => s + (counts[t] ?? 0), 0);
    const negativeCount = NEGATIVE_REACTIONS.reduce((s, t) => s + (counts[t] ?? 0), 0);
    const total = positiveCount + negativeCount;

    if (total < FLIP_MIN_REACTIONS) return;

    const sentimentScore = positiveCount / total;
    const currentArena = character.arena as 'hero' | 'villain';

    const shouldFlipToVillain = currentArena === 'hero' && sentimentScore < FLIP_THRESHOLD_VILLAIN;
    const shouldFlipToHero = currentArena === 'villain' && sentimentScore > FLIP_THRESHOLD_HERO;

    if (!shouldFlipToVillain && !shouldFlipToHero) return;

    const newArena = shouldFlipToVillain ? 'villain' : 'hero';

    await this.prisma.character.update({
      where: { id: character.id },
      data: { arena: newArena },
    });

    this.logger.log(`Arena flip: ${characterSlug} → ${newArena} (score=${sentimentScore.toFixed(2)})`);

    this.realtime.emitArenaFlip({ characterSlug, newArena, sentimentScore });
  }
}
