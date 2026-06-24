'use client';

import { useEffect, useRef } from 'react';
import { getSocket } from '@/lib/socket';

interface ReactionUpdatePayload {
  characterSlug: string;
  type: string;
  delta: number;
  total: number;
}

interface ArenaFlipPayload {
  characterSlug: string;
  newArena: 'hero' | 'villain';
  sentimentScore: number;
}

export function useCharacterSocket(
  slug: string,
  onUpdate: (payload: ReactionUpdatePayload) => void,
  onArenaFlip?: (payload: ArenaFlipPayload) => void,
) {
  const onUpdateRef = useRef(onUpdate);
  onUpdateRef.current = onUpdate;

  const onArenaFlipRef = useRef(onArenaFlip);
  onArenaFlipRef.current = onArenaFlip;

  useEffect(() => {
    const socket = getSocket();
    socket.emit('join:character', slug);

    function reactionHandler(payload: ReactionUpdatePayload) {
      if (payload.characterSlug === slug) {
        onUpdateRef.current(payload);
      }
    }

    function flipHandler(payload: ArenaFlipPayload) {
      if (payload.characterSlug === slug) {
        onArenaFlipRef.current?.(payload);
      }
    }

    socket.on('reaction:update', reactionHandler);
    socket.on('arena:flip', flipHandler);

    return () => {
      socket.off('reaction:update', reactionHandler);
      socket.off('arena:flip', flipHandler);
      socket.emit('leave:character', slug);
    };
  }, [slug]);
}
