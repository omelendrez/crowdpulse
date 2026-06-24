import { Injectable, OnModuleDestroy, OnModuleInit, Logger } from '@nestjs/common';
import Redis from 'ioredis';

export const KEYS = {
  reactionCount: (slug: string, type: string) => `char:counts:${slug}:${type}`,
  rankingHeroes: (window: string) => `ranking:heroes:${window}`,
  rankingVillains: (window: string) => `ranking:villains:${window}`,
  rateLimit: (ip: string, slug: string) => `ratelimit:${ip}:${slug}`,
};

// Daily and weekly TTLs in seconds
export const TTL = {
  daily: 86400,
  weekly: 604800,
  rateLimit: 3600, // 1 hour window for IP rate limiting
};

@Injectable()
export class RedisService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(RedisService.name);
  readonly client: Redis;

  constructor() {
    this.client = new Redis(process.env.REDIS_URL ?? 'redis://localhost:6379', {
      lazyConnect: true,
    });
  }

  async onModuleInit() {
    await this.client.connect();
    this.logger.log('Redis connected');
  }

  async onModuleDestroy() {
    await this.client.quit();
  }

  async incrementReaction(slug: string, type: string, delta: number): Promise<number> {
    const allTimeKey = KEYS.reactionCount(slug, type);
    const total = await this.client.incrby(allTimeKey, delta);

    // Update ranking sorted sets for all windows
    const arenaKey = (window: string) =>
      slug.startsWith('team-') || true
        ? KEYS.rankingHeroes(window) // will be set correctly per arena in ReactionsService
        : KEYS.rankingVillains(window);

    return total;
  }

  async updateRanking(arena: 'hero' | 'villain', slug: string, delta: number): Promise<void> {
    const windows = ['daily', 'weekly', 'allTime'];
    const rankKey = arena === 'hero' ? KEYS.rankingHeroes : KEYS.rankingVillains;

    await Promise.all(
      windows.map((w) => this.client.zincrby(rankKey(w), delta, slug)),
    );
  }

  async getReactionCounts(slug: string): Promise<Record<string, number>> {
    const types = ['hearts', 'flowers', 'crowns', 'confetti', 'tomatoes', 'slime', 'eggs', 'boos'];
    const keys = types.map((t) => KEYS.reactionCount(slug, t));
    const values = await this.client.mget(...keys);

    return Object.fromEntries(
      types.map((t, i) => [t, parseInt(values[i] ?? '0', 10)]),
    );
  }

  async getRankings(
    arena: 'hero' | 'villain',
    window: string,
    limit: number,
  ): Promise<{ slug: string; score: number }[]> {
    const key = arena === 'hero' ? KEYS.rankingHeroes(window) : KEYS.rankingVillains(window);
    const results = await this.client.zrevrange(key, 0, limit - 1, 'WITHSCORES');

    const rankings: { slug: string; score: number }[] = [];
    for (let i = 0; i < results.length; i += 2) {
      rankings.push({ slug: results[i], score: parseInt(results[i + 1], 10) });
    }
    return rankings;
  }

  async checkRateLimit(ip: string, slug: string, maxPerHour: number): Promise<boolean> {
    const key = KEYS.rateLimit(ip, slug);
    const count = await this.client.incr(key);
    if (count === 1) {
      await this.client.expire(key, TTL.rateLimit);
    }
    return count <= maxPerHour;
  }
}
