'use client';

import { useState, useCallback } from 'react';
import { useTranslations } from 'next-intl';
import type { Arena } from '@/lib/api';

interface Props {
  characterName: string;
  arena: Arena;
}

const ARENA_EMOJI: Record<Arena, string> = {
  hero: '⭐',
  villain: '🍅',
};

export function ShareButton({ characterName, arena }: Props) {
  const t = useTranslations('character');
  const [copied, setCopied] = useState(false);

  const handleShare = useCallback(async () => {
    const url = window.location.href;
    const emoji = ARENA_EMOJI[arena];
    const text = `${emoji} React to ${characterName} on CrowdPulse!`;

    if (navigator.share) {
      try {
        await navigator.share({ title: characterName, text, url });
        return;
      } catch {
        // User cancelled or share failed — fall through to clipboard
      }
    }

    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard also unavailable — silent fail
    }
  }, [characterName, arena]);

  return (
    <button
      type="button"
      onClick={handleShare}
      className="flex items-center gap-2 px-4 py-2 rounded-xl border border-border bg-surface-2 hover:bg-border text-text-secondary hover:text-text transition-all duration-150 text-sm font-medium"
    >
      <span>{copied ? '✓' : '↑'}</span>
      <span>{copied ? 'Copied!' : t('share')}</span>
    </button>
  );
}
