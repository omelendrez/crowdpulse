'use client';

import { useRef, useCallback, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { ReactionCanvas, type BurstFn } from './ReactionCanvas';
import { ReactionButton } from './ReactionButton';
import { SentimentMeter } from './SentimentMeter';
import { useReactions } from '@/hooks/useReactions';
import { useCharacterSocket } from '@/hooks/useCharacterSocket';
import type { CharacterDto, ReactionType } from '@/lib/api';
import { HERO_REACTIONS, VILLAIN_REACTIONS } from '@/lib/api';

interface Props {
  character: CharacterDto;
  locale: string;
}

export function CharacterReactions({ character, locale }: Props) {
  const t = useTranslations('character');
  const router = useRouter();
  const burstRef = useRef<BurstFn | null>(null);
  const [flipToast, setFlipToast] = useState<string | null>(null);

  const initialCounts = Object.fromEntries(
    character.reactions.map((r) => [r.type, r.count]),
  );

  const { counts, react, applyServerTotal } = useReactions(character.slug, initialCounts);

  // Derive sentiment from live counts — no separate state needed
  const positiveCount = HERO_REACTIONS.reduce((s, t) => s + (counts[t] ?? 0), 0);
  const negativeCount = VILLAIN_REACTIONS.reduce((s, t) => s + (counts[t] ?? 0), 0);
  const sentimentTotal = positiveCount + negativeCount;
  const sentimentScore = sentimentTotal > 0 ? positiveCount / sentimentTotal : 0.5;

  useCharacterSocket(
    character.slug,
    ({ type, total }) => {
      applyServerTotal(type, total);
    },
    ({ newArena, characterSlug }) => {
      const msg =
        newArena === 'villain'
          ? t('arenaFlip.toVillain')
          : t('arenaFlip.toHero');
      setFlipToast(msg);
      setTimeout(() => {
        const path =
          newArena === 'villain'
            ? `/${locale}/villain/${characterSlug}`
            : `/${locale}/hero/${characterSlug}`;
        router.push(path);
      }, 2500);
    },
  );

  const totalReactions = [...HERO_REACTIONS, ...VILLAIN_REACTIONS].reduce(
    (sum, type) => sum + (counts[type] ?? 0),
    0,
  );

  const handleReact = useCallback(
    (type: ReactionType, buttonEl: HTMLButtonElement) => {
      react(type);
      if (burstRef.current) {
        const rect = buttonEl.getBoundingClientRect();
        const containerRect = buttonEl.closest('.reaction-area')?.getBoundingClientRect();
        if (containerRect) {
          const x = rect.left - containerRect.left + rect.width / 2;
          const y = rect.top - containerRect.top;
          burstRef.current(type, x, y);
        }
      }
    },
    [react],
  );

  return (
    <div className="flex flex-col gap-6">
      {flipToast && (
        <div className="fixed inset-x-4 top-6 z-50 flex justify-center pointer-events-none">
          <div className="bg-accent text-white font-bold px-6 py-3 rounded-2xl shadow-xl text-center animate-bounce">
            {flipToast}
          </div>
        </div>
      )}

      <div className="flex items-baseline gap-2">
        <span className="text-3xl font-black tabular-nums text-text">
          {formatCount(totalReactions)}
        </span>
        <span className="text-text-secondary text-sm">{t('totalReactions')}</span>
      </div>

      <SentimentMeter
        sentimentScore={sentimentScore}
        positiveCount={positiveCount}
        negativeCount={negativeCount}
        totalReactions={totalReactions}
      />

      <div className="relative reaction-area">
        <ReactionCanvas burstRef={burstRef} />

        <div className="flex flex-col gap-2">
          <p className="text-xs font-semibold text-hero uppercase tracking-wider">
            {t('reactions.heroLabel')}
          </p>
          <div className="grid grid-cols-4 gap-2 relative">
            {HERO_REACTIONS.map((type) => (
              <ReactionButton
                key={type}
                type={type}
                count={counts[type] ?? 0}
                label={t(`reactions.${type}`)}
                arena="hero"
                onClick={handleReact}
              />
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-2 mt-4">
          <p className="text-xs font-semibold text-villain uppercase tracking-wider">
            {t('reactions.villainLabel')}
          </p>
          <div className="grid grid-cols-4 gap-2 relative">
            {VILLAIN_REACTIONS.map((type) => (
              <ReactionButton
                key={type}
                type={type}
                count={counts[type] ?? 0}
                label={t(`reactions.${type}`)}
                arena="villain"
                onClick={handleReact}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function formatCount(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return n.toString();
}
