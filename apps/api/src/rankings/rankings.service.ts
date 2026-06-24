import { Injectable } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';
import { RedisService } from '../redis/redis.service';

const DEFAULT_LIMIT = 10;

@Injectable()
export class RankingsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly redis: RedisService,
  ) {}

  async getRankings(
    arena: 'hero' | 'villain',
    window: 'daily' | 'weekly' | 'allTime' = 'daily',
    locale: string = 'en',
    limit: number = DEFAULT_LIMIT,
  ) {
    const slugsWithScores = await this.redis.getRankings(arena, window, limit);
    if (slugsWithScores.length === 0) return [];

    const slugs = slugsWithScores.map((r) => r.slug);

    const characters = await this.prisma.character.findMany({
      where: { slug: { in: slugs }, active: true },
      include: { translations: { where: { locale } } },
    });

    const charMap = new Map(characters.map((c) => [c.slug, c]));

    return slugsWithScores
      .map((item, index) => {
        const char = charMap.get(item.slug);
        if (!char) return null;
        const translation = char.translations?.[0];
        return {
          rank: index + 1,
          slug: char.slug,
          localizedSlug: translation?.slug ?? char.slug,
          name: translation?.name ?? char.slug,
          imageUrl: char.imageUrl,
          score: item.score,
        };
      })
      .filter(Boolean);
  }
}
