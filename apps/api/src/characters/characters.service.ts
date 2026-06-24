import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';
import { RedisService } from '../redis/redis.service';
import type { Arena } from '@crowdpulse/shared';
import { POSITIVE_REACTIONS, NEGATIVE_REACTIONS } from '@crowdpulse/shared';

@Injectable()
export class CharactersService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly redis: RedisService,
  ) {}

  async findAll(locale: string = 'en') {
    const characters = await this.prisma.character.findMany({
      where: { active: true },
      include: { translations: { where: { locale } } },
      orderBy: { createdAt: 'asc' },
    });

    return {
      heroes: await Promise.all(
        characters
          .filter((c) => c.arena === 'hero')
          .map((c) => this.withCounts(c, locale)),
      ),
      villains: await Promise.all(
        characters
          .filter((c) => c.arena === 'villain')
          .map((c) => this.withCounts(c, locale)),
      ),
    };
  }

  async findBySlug(slug: string, locale: string = 'en') {
    const translation = await this.prisma.characterTranslation.findFirst({
      where: { slug, locale },
      include: { character: { include: { translations: { where: { locale } } } } },
    });

    const character = translation?.character
      ?? await this.prisma.character.findUnique({
        where: { slug },
        include: { translations: { where: { locale } } },
      });

    if (!character || !character.active) throw new NotFoundException('Character not found');

    return this.withCounts(character, locale);
  }

  private async withCounts(character: any, locale: string) {
    const counts = await this.redis.getReactionCounts(character.slug);
    const translation = character.translations?.[0];

    const positiveCount = POSITIVE_REACTIONS.reduce((s, t) => s + (counts[t] ?? 0), 0);
    const negativeCount = NEGATIVE_REACTIONS.reduce((s, t) => s + (counts[t] ?? 0), 0);
    const total = positiveCount + negativeCount;
    const sentimentScore = total > 0 ? positiveCount / total : 0.5;

    return {
      id: character.id,
      slug: character.slug,
      imageUrl: character.imageUrl,
      arena: character.arena as Arena,
      arenaLocked: character.arenaLocked,
      name: translation?.name ?? character.slug,
      description: translation?.description ?? null,
      localizedSlug: translation?.slug ?? character.slug,
      reactions: Object.entries(counts).map(([type, count]) => ({ type, count })),
      totalReactions: Object.values(counts).reduce((a, b) => a + b, 0),
      positiveCount,
      negativeCount,
      sentimentScore,
    };
  }
}
