import type { ReactionType, Arena } from '@crowdpulse/shared';

export const ROOMS = {
  character: (slug: string) => `character:${slug}`,
  rankings: 'rankings:global',
} as const;

export interface ReactionUpdatePayload {
  characterSlug: string;
  type: ReactionType;
  delta: number;
  total: number;
}

export interface RankingsUpdatePayload {
  window: 'daily' | 'weekly' | 'allTime';
  heroes: { slug: string; name: string; imageUrl: string; score: number }[];
  villains: { slug: string; name: string; imageUrl: string; score: number }[];
}

export interface ArenaFlipPayload {
  characterSlug: string;
  newArena: Arena;
  sentimentScore: number;
}

export interface ServerToClientEvents {
  'reaction:update': (payload: ReactionUpdatePayload) => void;
  'rankings:update': (payload: RankingsUpdatePayload) => void;
  'arena:flip': (payload: ArenaFlipPayload) => void;
}

export interface ClientToServerEvents {
  'join:character': (slug: string) => void;
  'leave:character': (slug: string) => void;
}
