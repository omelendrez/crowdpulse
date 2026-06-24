'use client';

import { useTranslations } from 'next-intl';

interface Props {
  sentimentScore: number;
  positiveCount: number;
  negativeCount: number;
  totalReactions: number;
}

const FLIP_MIN = 50;
const VILLAIN_THRESHOLD = 0.3;
const HERO_THRESHOLD = 0.7;

export function SentimentMeter({
  sentimentScore,
  positiveCount,
  negativeCount,
  totalReactions,
}: Props) {
  const t = useTranslations('character');
  const pct = Math.round(sentimentScore * 100);
  const hasEnough = positiveCount + negativeCount >= FLIP_MIN;

  const verdict =
    sentimentScore >= HERO_THRESHOLD
      ? 'hero'
      : sentimentScore <= VILLAIN_THRESHOLD
        ? 'villain'
        : 'contested';

  const verdictColor =
    verdict === 'hero'
      ? 'text-hero'
      : verdict === 'villain'
        ? 'text-villain'
        : 'text-text-secondary';

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between text-xs text-text-secondary">
        <span>{t('sentiment.crowd')}</span>
        <span className={`font-bold ${verdictColor}`}>
          {t(`sentiment.verdict.${verdict}`)}
        </span>
      </div>

      {/* Progress bar */}
      <div className="relative h-3 rounded-full bg-surface-2 overflow-hidden">
        {/* Positive fill from left */}
        <div
          className="absolute inset-y-0 left-0 bg-hero rounded-full transition-all duration-700"
          style={{ width: `${pct}%` }}
        />
        {/* Villain threshold marker */}
        <div
          className="absolute inset-y-0 w-0.5 bg-bg opacity-60"
          style={{ left: `${VILLAIN_THRESHOLD * 100}%` }}
        />
        {/* Hero threshold marker */}
        <div
          className="absolute inset-y-0 w-0.5 bg-bg opacity-60"
          style={{ left: `${HERO_THRESHOLD * 100}%` }}
        />
      </div>

      <div className="flex items-center justify-between text-xs">
        <span className="text-villain">
          ❤️‍🔥 {positiveCount.toLocaleString()} {t('sentiment.love')}
        </span>
        {!hasEnough && (
          <span className="text-text-muted text-center">
            {t('sentiment.needMore', { count: FLIP_MIN - (positiveCount + negativeCount) })}
          </span>
        )}
        <span className="text-hero">
          {negativeCount.toLocaleString()} 🍅 {t('sentiment.hate')}
        </span>
      </div>
    </div>
  );
}
