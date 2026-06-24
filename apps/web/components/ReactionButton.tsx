'use client';

import type { ReactionType } from '@/lib/api';

const EMOJIS: Record<ReactionType, string> = {
  hearts: '❤️',
  flowers: '🌸',
  crowns: '👑',
  confetti: '🎊',
  tomatoes: '🍅',
  slime: '🟢',
  eggs: '🥚',
  boos: '👎',
};

interface Props {
  type: ReactionType;
  count: number;
  label: string;
  arena: 'hero' | 'villain';
  onClick: (type: ReactionType, buttonEl: HTMLButtonElement) => void;
}

export function ReactionButton({ type, count, label, arena, onClick }: Props) {
  const accentClass = arena === 'hero' ? 'border-hero/30 hover:border-hero/70 hover:bg-hero/10 active:scale-95' : 'border-villain/30 hover:border-villain/70 hover:bg-villain/10 active:scale-95';

  return (
    <button
      type="button"
      aria-label={label}
      className={`flex flex-col items-center gap-1 px-4 py-3 rounded-xl border bg-surface-2 transition-all duration-150 select-none touch-manipulation ${accentClass}`}
      onClick={(e) => onClick(type, e.currentTarget)}
    >
      <span className="text-2xl leading-none">{EMOJIS[type]}</span>
      <span className="text-xs font-semibold text-text-secondary tabular-nums">
        {formatCount(count)}
      </span>
    </button>
  );
}

function formatCount(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return n.toString();
}
