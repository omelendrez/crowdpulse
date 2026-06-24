export type Arena = 'hero' | 'villain';

export type ReactionType =
  | 'hearts'
  | 'flowers'
  | 'crowns'
  | 'confetti'
  | 'tomatoes'
  | 'slime'
  | 'eggs'
  | 'boos';

export type RankingWindow = 'daily' | 'weekly' | 'allTime';

export type Locale = 'en' | 'es' | 'pt';

export const HERO_REACTIONS: ReactionType[] = ['hearts', 'flowers', 'crowns', 'confetti'];
export const VILLAIN_REACTIONS: ReactionType[] = ['tomatoes', 'slime', 'eggs', 'boos'];

export interface ReactionCount {
  type: ReactionType;
  count: number;
}

export const POSITIVE_REACTIONS: ReactionType[] = ['hearts', 'flowers', 'crowns', 'confetti'];
export const NEGATIVE_REACTIONS: ReactionType[] = ['tomatoes', 'slime', 'eggs', 'boos'];

export const FLIP_THRESHOLD_VILLAIN = 0.3; // score below this → flip to villain
export const FLIP_THRESHOLD_HERO = 0.7;    // score above this → flip to hero
export const FLIP_MIN_REACTIONS = 50;       // minimum reactions before a flip can occur

export interface CharacterSummary {
  id: string;
  slug: string;
  imageUrl: string;
  arena: Arena;
  arenaLocked: boolean;
  name: string;
  totalReactions: number;
  positiveCount: number;
  negativeCount: number;
  sentimentScore: number;
  reactions: ReactionCount[];
}
