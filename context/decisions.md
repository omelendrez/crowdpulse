# Decisions Log

Architectural and technical decisions made during the project. Each entry: what was decided, why, and alternatives considered.

---

## 2026-05-25 — Dark theme always on; design system tokens

**Decision:** CrowdPulse is always dark — no system preference detection, no light mode toggle. The design system is defined as Tailwind v4 CSS tokens in `globals.css` via `@theme`. Font is Inter. Arena accents: gold (`#facc15`) for heroes, red (`#f43f5e`) for villains. Primary UI accent: indigo (`#6366f1`).

**Why:** The audience (Gen Z, meme culture, gamers) overwhelmingly prefers dark UI. Dark backgrounds make animated reaction effects (bright confetti, glowing hearts, flying tomatoes) visually pop. A fixed theme gives consistent brand identity. System-preference detection adds complexity for zero benefit at this stage.

---

## 2026-05-25 — FIFA World Cup 2026 as the MVP launch vehicle

**Decision:** The first public launch of CrowdPulse focuses exclusively on the 2026 FIFA World Cup — national teams and players as the character roster. Target launch: before June 19, 2026 (tournament kickoff).

**Why:** The World Cup is a once-every-four-years global event with massive, concentrated social media engagement. It solves the platform's two hardest bootstrapping problems: (1) content recognizability — no one needs to explain who Mbappé or Vinicius Jr. is; (2) the Heroes/Villains dynamic plays out naturally via match results in real time. It also addresses the legal risk concern — football players in a sporting context are the safest category of public figure. EN/ES/PT target languages map perfectly to the core football markets (USA/England, Spain/Latin America, Brazil/Portugal). After the tournament the platform has real engagement data and brand awareness to expand from.

**Alternative considered:** General-purpose meme/celebrity platform from day one. Rejected — too broad a content scope to curate well, higher legal risk, harder cold start.

---

## 2026-05-25 — Anonymous reactions for MVP (no login required)

**Decision:** Users can react without creating an account. Rate limiting is enforced by IP. Gamification (XP, badges, streaks) applies only to logged-in users.

**Why:** The World Cup launch window is too short to justify a friction-heavy auth-first funnel. Anonymous reactions maximize participation during high-traffic viral moments (match results, penalties). The share button is the viral engine — anonymous users must be able to reach it in two taps.

**Alternative considered:** Login required to react. Rejected for MVP — kills conversion during viral spikes.

---

## 2026-05-25 — Docker for infra in dev, fully containerized in production; Caddy as shared VPS proxy

**Decision:** In local development, Docker Compose runs only the infra services (Postgres 16 + Redis 7). The app processes (`npm run dev`) run directly on the host. In production, all app services are fully containerized. Reverse proxy and TLS are handled by a shared Caddy container on the VPS — not a per-project Nginx container.

**Why (dev split):** File-watching and hot reload (Next.js HMR, NestJS watch mode) are slow when app processes run inside Docker on macOS due to volume mount overhead. Running apps on the host gives fast feedback loops while keeping the environment consistent via containerized infra.

**Why (Caddy):** The Hetzner VPS is shared across multiple projects (leyradar, concilia, rianna, softbahia, crowdpulse). Caddy runs once as a standalone container (`/opt/proxy/`), handles automatic TLS for all domains, and routes to each project via the shared `proxy` Docker network. No Certbot, no per-project Nginx. All app containers must join the external `proxy` network.

**Critical:** Always pass `-p crowdpulse` to all `docker compose` commands on the VPS to prevent volume name collisions with other projects. See `/Users/omarmelendrez/code/labs/vps-hetzner/README.md` for the incident that led to this rule.

**Applied to:** `docker-compose.yml` (dev — infra only), `infra/docker-compose.prod.yml` (prod — all app services, joins `proxy` network).

---

## 2026-05-25 — Admin-curated characters only (MVP)

**Decision:** Characters are created and managed by platform admins only. No user submissions in MVP.

**Why:** Quality control, legal safety, moderation simplicity, and stronger viral campaigns. User-submitted characters would require a moderation pipeline that adds significant complexity before the core product is validated.

**Alternative considered:** Open character submissions with moderation queue. Deferred to post-MVP.

---

## 2026-05-25 — Monorepo with npm workspaces + Turborepo

**Decision:** Single monorepo with `apps/` and `packages/` as npm workspaces, orchestrated with Turborepo.

**Why:** The database schema and shared types need to be consumed by the API, the web app, and eventually the admin portal. A monorepo avoids duplication and keeps builds consistent. Same pattern as leyradar project.

---

## 2026-05-25 — NestJS for API (not Next.js API routes)

**Decision:** Dedicated NestJS API at `apps/api`. Not Next.js route handlers.

**Why:** The real-time Socket.io server, BullMQ workers, and ranking aggregation pipeline are long-running server-side concerns. Next.js serverless API routes are not appropriate for these workloads.

---

## 2026-05-25 — JWT access tokens only (no refresh tokens)

**Decision:** Auth uses a single JWT access token. No refresh tokens, no sessions.

**Why:** Simplicity for MVP. Token expiry can be set generously. Adding refresh tokens is straightforward if needed later. Same pattern as leyradar.

---

## 2026-05-25 — Reactions batched client-side before submission

**Decision:** Client accumulates reaction taps in a debounce window (500ms) and sends a single batched request rather than one request per tap.

**Why:** Characters will receive hundreds of simultaneous reactions during viral events. Sending one HTTP request per tap would flood the API and create a poor real-time feel. Batch + optimistic UI update gives responsiveness without server load.

---

## 2026-05-25 — Redis for live counters, Postgres as authoritative store

**Decision:** Live reaction counts are served from Redis. Postgres stores the authoritative record via periodic snapshots.

**Why:** Rankings and live counters need sub-millisecond read latency under high concurrency. Postgres row-level locking at high write volume would be a bottleneck. Redis INCR is atomic and fast; BullMQ aggregation jobs flush to Postgres asynchronously.

---

## 2026-05-25 — i18n from day one (EN/ES/PT)

**Decision:** next-intl wired up from the first commit, with localized URL slugs in the database.

**Why:** Adding i18n after the fact requires refactoring routes, URLs, and database queries. The target audience includes large Spanish and Portuguese-speaking markets. The concept document explicitly calls for this.

---

## 2026-05-25 — No shadcn — custom Tailwind components

**Decision:** UI components built from scratch with Tailwind CSS. No shadcn or component libraries.

**Why:** The platform needs a distinctive, gamified visual style. Component library defaults would fight the design system. Same approach as leyradar. Full control over animations and visual identity.

---

## 2026-05-25 — PWA first, native apps in Phase 2

**Decision:** MVP is a Next.js responsive PWA, installable on iOS and Android. Native React Native apps deferred to Phase 2.

**Why:** Faster MVP validation, lower development cost, immediate cross-platform support, easier updates. Native apps add value after traction is proven.

---

## 2026-05-25 — PixiJS v8 for reaction animations (not Phaser)

**Decision:** PixiJS v8 is used for animated reaction particle bursts. Phaser was rejected.

**Why:** CrowdPulse only needs a particle emitter — flying hearts, tomatoes, confetti. PixiJS is ~2MB vs Phaser's ~5MB, purpose-built for 2D rendering, and integrates cleanly with React via a canvas ref. Phaser's game framework (physics, scenes, cameras) is unused weight. If game mechanics are added post-MVP, Phaser can be scoped to that feature without touching the reaction UI. Implementation: `ReactionCanvas.tsx` mounts a transparent PixiJS `Application`, a single `ticker` loop updates all active particles, `burstRef` is called on each button tap to spawn 10 emoji particles that float up and fade out.

---

## 2026-05-25 — Emoji placeholders for character images; flag emojis for teams

**Decision:** While real character photos are not yet available, national teams are represented by their Unicode country flag emoji (🇦🇷, 🇧🇷, 🇫🇷, etc.) and players by ⚽ with a country flag badge. The mapping lives in `lib/characters.ts`. Character type (team vs player) is derived from the `imageUrl` path (`/images/teams/` vs `/images/players/`).

**Why:** Flag emojis are universally recognized, require zero assets, and create immediate visual differentiation between 78 characters. This avoids the placeholder-looks-identical problem and keeps the UI functional before real photography is sourced. The imageUrl path convention was already in the seed data, making team detection zero-cost.

**Alternative considered:** Placeholder service URLs (e.g. `placehold.co`). Rejected — requires internet for every card render and still looks identical.

---

## 2026-05-27 — AI-generated cartoon avatars via gpt-image-1, stored in public/

**Decision:** Character images are generated with OpenAI's `gpt-image-1` model using custom prompts per character (48 team mascots + 30 player caricatures). Images are stored as PNG in `apps/web/public/images/{teams,players}/{slug}.png` and served as Next.js static files — no external CDN for MVP.

**Why:** gpt-image-1 (replaced dall-e-3 in 2025) produces consistent cartoon caricature style matching the platform's satirical/arcade aesthetic. Local `public/` storage keeps infra simple for MVP — images are baked into the Docker image at build time (~5–15MB total). External CDN (Cloudflare R2) can be added post-MVP if image count or bundle size becomes a concern. Script is resumable and supports single-character regeneration via `ONLY=slug`.

**Alternative considered:** Cloudflare R2 from day one. Deferred — unnecessary complexity before the first deploy is validated.

---

## 2026-05-25 — Next.js 16 uses `proxy.ts` instead of `middleware.ts`

**Decision:** The locale routing file is named `proxy.ts` (not `middleware.ts`).

**Why:** Next.js 16 renamed the middleware convention to "proxy". Using `middleware.ts` still works but logs a deprecation warning on every request. `proxy.ts` exports the same function and `config.matcher` — it is purely a filename change with no API difference.

---

## 2026-05-27 — Community-driven arena flip via sentiment score

**Decision:** A character's arena (hero/villain) is determined by community reaction sentiment rather than admin assignment alone. Sentiment score = positiveReactions / (positive + negative). Thresholds: score < 0.3 → flip to villain; score > 0.7 → flip to hero. Minimum 50 reactions required before any flip. Admins can pin a character's arena via `arenaLocked = true` to prevent community flips. All 8 reaction types are available on every character page regardless of current arena (Love group: hearts/flowers/crowns/confetti; Hate group: tomatoes/slime/eggs/boos).

**Why:** Admin-only arena assignment is an arbitrary personal judgment. Community voting makes the hero/villain dynamic meaningful — if a player wins the tournament, the crowd will naturally push them to hero; a controversial player will get roasted. This is the core social mechanic of the platform. The `arenaLocked` override lets admins pin canonical villains (e.g., the three initial seeded villains) so they don't get flipped by ironic voting.

**Implementation:** `ArenaFlipService.checkAndFlip()` is called fire-and-forget after each reaction batch in `ReactionsService.create()`. It reads Redis counts, computes sentiment, and if a threshold is crossed, updates Postgres and emits `arena:flip` via Socket.io to all clients in that character's room. Frontend shows a toast and redirects to the correct arena URL after 2.5 seconds.
