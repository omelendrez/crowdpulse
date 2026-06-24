const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000/api/v1';

export type ReactionType = 'hearts' | 'flowers' | 'crowns' | 'confetti' | 'tomatoes' | 'slime' | 'eggs' | 'boos';
export type Arena = 'hero' | 'villain';

export interface ReactionCount {
  type: ReactionType;
  count: number;
}

export interface CharacterDto {
  id: string;
  slug: string;
  imageUrl: string;
  arena: Arena;
  arenaLocked: boolean;
  name: string;
  description: string | null;
  localizedSlug: string;
  reactions: ReactionCount[];
  totalReactions: number;
  positiveCount: number;
  negativeCount: number;
  sentimentScore: number;
}

export interface CharactersResponse {
  heroes: CharacterDto[];
  villains: CharacterDto[];
}

export const HERO_REACTIONS: ReactionType[] = ['hearts', 'flowers', 'crowns', 'confetti'];
export const VILLAIN_REACTIONS: ReactionType[] = ['tomatoes', 'slime', 'eggs', 'boos'];

export async function getCharacters(locale: string): Promise<CharactersResponse> {
  const res = await fetch(`${API_BASE}/characters?locale=${locale}`, {
    next: { revalidate: 30 },
  });
  if (!res.ok) throw new Error('Failed to fetch characters');
  return res.json() as Promise<CharactersResponse>;
}

export async function getCharacter(slug: string, locale: string): Promise<CharacterDto> {
  const res = await fetch(`${API_BASE}/characters/${slug}?locale=${locale}`, {
    next: { revalidate: 30 },
  });
  if (!res.ok) throw new Error('Character not found');
  return res.json() as Promise<CharacterDto>;
}

export async function postReaction(
  characterSlug: string,
  type: ReactionType,
  count: number,
): Promise<void> {
  await fetch(`${API_BASE}/reactions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ characterSlug, type, count }),
  });
}
