'use client';

import { useEffect, useRef } from 'react';
import type { ReactionType } from '@/lib/api';

const EMOJIS: Record<string, string> = {
  hearts: '❤️',
  flowers: '🌸',
  crowns: '👑',
  confetti: '🎊',
  tomatoes: '🍅',
  slime: '🟢',
  eggs: '🥚',
  boos: '👎',
};

export type BurstFn = (type: ReactionType, x: number, y: number) => void;

export function ReactionCanvas({
  burstRef,
}: {
  burstRef: React.RefObject<BurstFn | null>;
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let destroyed = false;
    let appInstance: import('pixi.js').Application | null = null;

    (async () => {
      const { Application, Text, TextStyle } = await import('pixi.js');
      if (destroyed) return;

      const app = new Application();
      await app.init({
        backgroundAlpha: 0,
        resizeTo: container,
        antialias: true,
        resolution: window.devicePixelRatio || 1,
        autoDensity: true,
      });

      if (destroyed) {
        app.destroy(true);
        return;
      }

      appInstance = app;
      container.appendChild(app.canvas as HTMLCanvasElement);

      interface Particle {
        text: import('pixi.js').Container;
        vx: number;
        vy: number;
      }

      const particles: Particle[] = [];

      app.ticker.add(() => {
        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];
          p.text.x += p.vx;
          p.text.y += p.vy;
          p.vy += 0.35;
          p.text.alpha -= 0.02;
          if (p.text.alpha <= 0) {
            app.stage.removeChild(p.text);
            particles.splice(i, 1);
          }
        }
      });

      burstRef.current = (type: ReactionType, x: number, y: number) => {
        const emoji = EMOJIS[type] ?? '✨';
        for (let i = 0; i < 10; i++) {
          const style = new TextStyle({ fontSize: 22 + Math.random() * 14 });
          const text = new Text({ text: emoji, style });
          text.x = x + (Math.random() - 0.5) * 24;
          text.y = y;
          text.anchor.set(0.5);
          const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 0.85;
          const speed = 4 + Math.random() * 5;
          particles.push({ text, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed });
          app.stage.addChild(text);
        }
      };
    })().catch(console.error);

    return () => {
      destroyed = true;
      burstRef.current = null;
      appInstance?.destroy(true);
      appInstance = null;
    };
  }, [burstRef]);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 pointer-events-none"
      style={{ zIndex: 10 }}
    />
  );
}
