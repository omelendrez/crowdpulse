# Changelog

---

## 2026-05-27 — Bug fixes + player photos overhaul (web v0.4.1)

**apps/web** bumped to `0.4.1`.

### Fixed
- **Reaction double-count bug** — clicking a reaction incremented the counter twice (once optimistic, once from the Socket.io echo). Fixed by replacing `applyDelta(type, delta)` with `applyServerTotal(type, total)` which sets the count to the authoritative Redis total rather than adding on top of the optimistic value. Sentiment meter now derived directly from `counts` state — no separate positiveCount/negativeCount state needed.
- **Vinicius Jr. and Endrick not showing on home page** — stale Next.js image cache had a failed response for their `.jpg` files from when they didn't yet exist. Fixed by clearing `.next/cache/images/`.

### Changed
- **Player photos** — switched Wikipedia download from `pageimages` API (returns an algorithmically chosen thumbnail, often an action shot) to the REST summary API (`/api/rest_v1/page/summary/{title}`) which returns `originalimage` — the infobox lead portrait. All 30 players re-downloaded; Endrick and Rodri kept previous photos (no `originalimage` available on their REST API response).
- **Removed all 30 player `.png` caricatures** from `apps/web/public/images/players/` — replaced entirely by Wikipedia `.jpg` photos.
- **Wikimedia Commons attribution** added to footer in `[locale]/layout.tsx` — required by CC license terms.
- **`download-player-photos.mjs`** updated to use REST summary API; removed unused `SIZE` env var.

---

## 2026-05-27 — Community-driven arena flip (web v0.4.0, api v0.1.0)

**apps/web** bumped to `0.4.0`. **apps/api** bumped to `0.1.0`.

### Added
- **Arena flip system** — community votes determine a character's arena; sentiment score = positiveReactions / (positive + negative); flip thresholds: <0.3 → villain, >0.7 → hero; minimum 50 reactions required; `arenaLocked` admin pin to prevent flipping
- **`arenaLocked` DB field** — Prisma migration `20260527172734_add_arena_locked` adds `arenaLocked Boolean @default(false)` to Character
- **`arena-flip.service.ts`** — NestJS service that reads Redis counts, computes sentiment score, flips arena in Postgres, emits `arena:flip` Socket.io event
- **`arena:flip` Socket.io event** — `ArenaFlipPayload { characterSlug, newArena, sentimentScore }` broadcast to character room
- **`SentimentMeter.tsx`** — community verdict progress bar showing positive/negative ratio and verdict label (Hero / Villain / Contested)
- All 8 reaction types shown on every character page (split into Love / Hate groups) — arena no longer restricts which reaction types are available
- `sentimentScore`, `positiveCount`, `negativeCount`, `arenaLocked` fields added to `CharacterDto` and `withCounts()` API response
- Arena flip toast notification + router redirect when `arena:flip` event received client-side
- i18n strings for `sentiment.*` and `arenaFlip.*` in EN/ES/PT

### Changed
- `reactions.service.ts` — removed arena-based reaction type validation; any reaction type accepted on any character
- `useCharacterSocket` — accepts optional `onArenaFlip` callback
- Hero/villain pages — redirect (not 404) if character is in wrong arena (handles post-flip navigation)
- `CharacterReactions` — accepts `locale` prop for flip redirect; shows both HERO_REACTIONS and VILLAIN_REACTIONS with group headers

### Shared package changes
- Added `POSITIVE_REACTIONS`, `NEGATIVE_REACTIONS`, `FLIP_THRESHOLD_VILLAIN`, `FLIP_THRESHOLD_HERO`, `FLIP_MIN_REACTIONS` constants
- `CharacterSummary` extended with `arenaLocked`, `positiveCount`, `negativeCount`, `sentimentScore`

---

## 2026-05-27 — AI-generated character images (v0.3.0)

**apps/web** bumped to `0.3.0`.

### Added
- **`scripts/generate-images.mjs`** — batch image generation script using `gpt-image-1`; 78 custom prompts (48 teams + 30 players); resumable (skips existing files); rate-limited; `ONLY=slug` flag for single regeneration
- **`openai`** added to root devDependencies
- **`OPENAI_API_KEY`** added to `.env.example`
- **`predev` script** in root `package.json` — kills ports 4000, 3001, 3002 before `turbo run dev`

### Changed
- **`CharacterCard.tsx`** — replaced flag emoji with `<Image fill object-cover>` from `next/image`; country flag badge kept as overlay for players
- **`hero/[slug]/page.tsx`** and **`villain/[slug]/page.tsx`** — replaced emoji with `<Image priority>` ; `aspect-video` → `aspect-square`
- **`seed.ts`** — image paths updated from `.jpg` to `.png`
- **Root `package.json`** — added `packageManager: npm@11.9.0` (required by Turborepo 2.9+)

### Fixed
- `ReactionCanvas.tsx` PixiJS TypeScript error: `Particle.text` typed as `import('pixi.js').Container` instead of `Text` (which resolved to DOM `Text` node)

---

## 2026-05-25 — Web app complete (v0.2.0)

**apps/web** bumped to `0.2.0`.

### Added
- **next-intl i18n** — EN/ES/PT locale routing via `proxy.ts` (Next.js 16 convention); all UI strings localized in `messages/{en,es,pt}.json`
- **Home page** — leaderboard with heroes (players + national teams, separate grids) and villains sections
- **Character pages** — `/[locale]/hero/[slug]` and `/[locale]/villain/[slug]` server components with arena validation
- **Reaction UI** — `CharacterReactions.tsx` wires PixiJS canvas + reaction buttons + Socket.io live updates + debounced batch POST
- **PixiJS v8 particle bursts** — `ReactionCanvas.tsx`; transparent canvas overlay; 10 emoji particles per tap; single ticker loop with gravity and fade
- **Socket.io live updates** — `useCharacterSocket` hook; join/leave character rooms; `reaction:update` deltas applied to optimistic state
- **Debounced batch reactions** — `useReactions` hook; 500ms debounce window; max 20 per flush; fire-and-forget POST
- **Share button** — `navigator.share()` on mobile; clipboard fallback with "Copied!" toast on desktop
- **Flag emoji visual system** — `lib/characters.ts`; teams show large country flag; players show ⚽ + country flag badge; teams and players in separate grid sections
- **CharacterCard** — team vs player detection from `imageUrl` path; rank badge; reaction count; arena-colored link

### Fixed
- Next.js 16: renamed `middleware.ts` → `proxy.ts` to eliminate deprecation warnings
- Prisma CLI `.env` resolution in monorepo: added `packages/database/.env` so Prisma finds `DATABASE_URL`

---

## 2026-05-25 — NestJS API + database (v0.1.0)

**apps/api** `0.1.0`, **packages/database** `0.1.0`.

### Added
- NestJS API with modules: health, characters, reactions, rankings, redis, socket gateway
- Prisma schema: User, Character, CharacterTranslation, Reaction, RankingSnapshot, DailyEvent, Badge, UserBadge
- First migration: `20260525215633_init`
- Seed script: 78 WC 2026 characters (48 national teams + 27 hero players + 3 villain players), 234 translations
- Redis service: live counters (`char:counts:{slug}:{type}`), ranking sorted sets, IP rate limiting
- Socket.io gateway: `join:character` / `leave:character` rooms, `reaction:update` broadcasts
- `packages/shared`: Arena, ReactionType, RankingWindow, Locale types
- `packages/realtime`: Socket.io event types, room name helpers
- Docker Compose: Postgres 16 + Redis 7 for local dev
