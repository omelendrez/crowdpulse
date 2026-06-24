import Image from 'next/image';
import Link from 'next/link';
import type { CharacterDto } from '@/lib/api';
import { getCharacterKind, getCountryFlag } from '@/lib/characters';

interface Props {
  character: CharacterDto;
  locale: string;
  rank?: number;
}

export function CharacterCard({ character, locale, rank }: Props) {
  const isHero = character.arena === 'hero';
  const arenaPath = isHero ? 'hero' : 'villain';
  const accentClass = isHero
    ? 'border-hero/20 hover:border-hero/40'
    : 'border-villain/20 hover:border-villain/40';
  const badgeClass = isHero ? 'bg-hero/10 text-hero' : 'bg-villain/10 text-villain';

  const kind = getCharacterKind(character.imageUrl);
  const countryFlag = kind === 'player' ? getCountryFlag(character.slug) : null;

  return (
    <Link
      href={`/${locale}/${arenaPath}/${character.localizedSlug}`}
      className={`group relative flex flex-col gap-3 p-4 rounded-2xl border bg-surface hover:bg-surface-2 transition-colors duration-200 ${accentClass}`}
    >
      {rank !== undefined && (
        <span className={`absolute top-3 right-3 text-xs font-bold px-2 py-0.5 rounded-full ${badgeClass}`}>
          #{rank + 1}
        </span>
      )}

      <div className="relative w-full aspect-square rounded-xl bg-surface-2 overflow-hidden">
        <Image
          src={character.imageUrl}
          alt={character.name}
          fill
          className="object-cover"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 280px"
        />
        {countryFlag && (
          <span className="absolute bottom-1.5 right-1.5 text-lg leading-none z-10">
            {countryFlag}
          </span>
        )}
      </div>

      <div className="flex flex-col gap-0.5">
        <p className="font-semibold text-text truncate">{character.name}</p>
        {character.description && (
          <p className="text-xs text-text-muted line-clamp-2">{character.description}</p>
        )}
      </div>

      <p className="text-xs font-medium text-text-secondary tabular-nums">
        {formatCount(character.totalReactions)} reactions
      </p>
    </Link>
  );
}

function formatCount(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return n.toString();
}
