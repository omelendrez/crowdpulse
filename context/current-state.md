# Current State

Last updated: 2026-05-27 (reaction double-count fix, player photos overhauled to Wikipedia infobox images, Wikimedia attribution footer)

## Current Phase

**Active development. Building toward World Cup launch (~June 19, 2026).**

Strategy: MVP focused exclusively on the 2026 FIFA World Cup — national teams and players as the character roster.

## What Exists

| Layer | Status |
|---|---|
| Product concept | Done — `docs/crowdpulse_project_concept_document.md` |
| Context / AI harness | Done — `context/` folder |
| CLAUDE.md | Done |
| Monorepo scaffold | Done — Turborepo + npm workspaces, all apps and packages created |
| `packages/shared` | Done — `Arena`, `ReactionType`, `RankingWindow`, `Locale` types + reaction type arrays |
| `packages/realtime` | Done — Socket.io event types, room name helpers |
| `packages/database` | Done — Prisma schema implemented, client generated, package builds clean |
| `docker-compose.yml` | Done — Postgres 16 + Redis 7 for local dev |
| NestJS API | Done — builds clean, all modules implemented |
| Next.js web app | Done — home/leaderboard (teams + players split), hero/villain character pages, reaction UI with PixiJS particle bursts, Socket.io live updates, share button, EN/ES/PT i18n, AI-generated cartoon images |
| Next.js admin portal | Scaffolded — dark theme + Inter font applied, boilerplate only |
| Database migration | Done — `20260525215633_init` applied against local Postgres |
| Seed script | Done — `packages/database/prisma/seed.ts`; 78 characters (75 heroes + 3 villains) seeded |
| Real-time layer | Done — Socket.io gateway in API + wired to web client via `useCharacterSocket` hook |
| i18n (next-intl) | Done — EN/ES/PT, `proxy.ts` routing, `messages/` folder, all UI strings localized |
| CI/CD | Not started |
| Production deploy | Not started |

## API — What's Built

`apps/api/src/`:

| Module | Routes | Notes |
|---|---|---|
| `health` | `GET /api/v1/health` | |
| `characters` | `GET /api/v1/characters?locale=` | Returns `{ heroes, villains }` with live reaction counts from Redis |
| `characters` | `GET /api/v1/characters/:slug?locale=` | Resolves by canonical or localized slug |
| `reactions` | `POST /api/v1/reactions` | Anonymous, IP rate-limited (200/hr/character), arena-validated, fire-and-forget DB write |
| `rankings` | `GET /api/v1/rankings/heroes?window=&locale=&limit=` | Served from Redis sorted sets |
| `rankings` | `GET /api/v1/rankings/villains?window=&locale=&limit=` | |
| Socket.io | `join:character` / `leave:character` | Emits `reaction:update` and `rankings:update` |

Redis key conventions (defined in `redis/redis.service.ts`):
- `char:counts:{slug}:{type}` — all-time reaction totals per type
- `ranking:heroes:{window}` / `ranking:villains:{window}` — sorted sets (daily, weekly, allTime)
- `ratelimit:{ip}:{slug}` — TTL 1hr, max 200 hits

## World Cup MVP Scope

- ~30–40 curated players + all 48 national teams
- Reaction buttons with live counters (no login required)
- IP-based rate limiting
- Daily/weekly/allTime leaderboard
- Share button (primary viral engine)
- EN/ES/PT i18n

**Out of scope for World Cup launch:** user accounts, XP/badges, admin portal UI, PWA, monetization.

## What's Next

1. ~~**Prisma migration**~~ — done
2. ~~**Seed script**~~ — done (78 WC characters: 48 teams + 30 players)
3. ~~**Next.js web**~~ — done (leaderboard, character pages, PixiJS reactions, Socket.io, i18n)
4. ~~**Share button**~~ — done (`navigator.share` + clipboard fallback + "Copied!" toast)
5. ~~**AI character images**~~ — done (`scripts/generate-images.mjs`, `gpt-image-1`, 78 images in `public/images/`)
6. **CI/CD + deploy** — GitHub Actions → GHCR → Hetzner

## Known Issues / Limitations

- `redis.service.ts` `incrementReaction()` has a dead lambda (`arenaKey`) — ranking update is called separately from `ReactionsService.create()`. The method can be simplified.
- Domain not yet registered.
- `packages/database/.env` holds DATABASE_URL for Prisma CLI — keep in sync with root `.env`.
- No real character images yet — all placeholder emoji (country flags for teams, ⚽ + country flag badge for players). Image hosting strategy needed before launch.

## Web App — Key Files

```
apps/web/
├── proxy.ts                          # Next.js 16 locale routing (replaces middleware.ts)
├── i18n/routing.ts                   # locales: en, es, pt
├── messages/{en,es,pt}.json          # all UI strings
├── lib/api.ts                        # typed fetch wrapper for NestJS API
├── lib/socket.ts                     # Socket.io singleton (client-only)
├── lib/characters.ts                 # flag emoji map, team vs player detection
├── hooks/useReactions.ts             # optimistic state + 500ms debounce batch POST
├── hooks/useCharacterSocket.ts       # join/leave character room, apply remote deltas
├── components/ReactionCanvas.tsx     # PixiJS v8 transparent canvas, 10-particle burst
├── components/ReactionButton.tsx     # emoji + count, arena-colored border
├── components/CharacterCard.tsx      # grid card with flag emoji + country badge
├── components/CharacterReactions.tsx # wires canvas + buttons + socket + hook
└── components/ShareButton.tsx        # navigator.share + clipboard fallback
```
