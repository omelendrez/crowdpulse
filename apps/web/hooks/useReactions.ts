'use client';

import { useState, useRef, useCallback } from 'react';
import { postReaction, type ReactionType } from '@/lib/api';

const DEBOUNCE_MS = 500;
const MAX_BATCH = 20;

export function useReactions(
  characterSlug: string,
  initialCounts: Record<string, number>,
) {
  const [counts, setCounts] = useState<Record<string, number>>(initialCounts);
  const pendingRef = useRef<Map<ReactionType, number>>(new Map());
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const flush = useCallback(async () => {
    const pending = pendingRef.current;
    if (pending.size === 0) return;
    pendingRef.current = new Map();

    for (const [type, count] of pending) {
      postReaction(characterSlug, type, Math.min(count, MAX_BATCH)).catch(
        () => {},
      );
    }
  }, [characterSlug]);

  const react = useCallback(
    (type: ReactionType) => {
      setCounts((prev) => ({ ...prev, [type]: (prev[type] ?? 0) + 1 }));
      pendingRef.current.set(
        type,
        (pendingRef.current.get(type) ?? 0) + 1,
      );
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(flush, DEBOUNCE_MS);
    },
    [flush],
  );

  const applyServerTotal = useCallback((type: string, total: number) => {
    setCounts((prev) => ({ ...prev, [type]: Math.max(prev[type] ?? 0, total) }));
  }, []);

  return { counts, react, applyServerTotal };
}
