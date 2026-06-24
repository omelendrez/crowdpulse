# Architecture

## High-Level Flow — Reaction Pipeline

```
[User taps reaction button]
         ↓
  [Optimistic UI update — local counter increment]
         ↓
  [POST /api/v1/reactions — debounced batch]
         ↓
  [API validates, persists to Postgres]
         ↓
  [Redis INCR — live counter cache]
         ↓
  [Socket.io broadcast — all clients on this character's room]
         ↓
  [BullMQ job — ranking aggregation (async, non-blocking)]
         ↓
  [Rankings updated in Redis + Postgres]
```

---

## Apps

### `apps/api` — NestJS REST API (port 4000)

Modules: `AuthModule`, `CharactersModule`, `ReactionsModule`, `RankingsModule`, `EventsModule`, `UsersModule`, `AdminModule`.

All routes are public for the World Cup MVP — no auth. Post-MVP will add JWT for user accounts.

**Implemented routes (MVP):**

```
GET    /api/v1/health
GET    /api/v1/characters?locale=en           # returns { heroes[], villains[] } with live counts
GET    /api/v1/characters/:slug?locale=en     # resolves canonical or localized slug
POST   /api/v1/reactions                      # anonymous, IP rate-limited (200/hr/character)
GET    /api/v1/rankings/heroes?window=daily&locale=en&limit=10
GET    /api/v1/rankings/villains?window=daily&locale=en&limit=10
```

**POST /api/v1/reactions body:**
```json
{ "characterSlug": "mbappe", "type": "hearts", "count": 5 }
```
- `count` is the debounced batch total from the client (max 20 per request)
- `type` must match the character's arena (hero → hearts/flowers/crowns/confetti; villain → tomatoes/slime/eggs/boos)

**Socket.io events:**
- Client → server: `join:character` (slug), `leave:character` (slug)
- Server → client: `reaction:update` `{ characterSlug, type, delta, total }`, `rankings:update` `{ window, heroes[], villains[] }`

### `apps/web` — Next.js 16 PWA (port 3001)

Routes (planned):
- `/` — landing / leaderboard
- `/[locale]/hero/[slug]` — hero character page with live reactions
- `/[locale]/villain/[slug]` — villain character page

### `apps/admin` — Next.js 16 admin portal (port 3002)

Out of scope for World Cup MVP — characters seeded directly via seed script.

---

## Real-Time Layer

- Socket.io server mounted on the NestJS API process (or separate process if load requires).
- Clients join a room per character: `character:{slug}`.
- On each reaction batch: server emits `reaction:update` with delta counts to the room.
- Live global counters emitted on `rankings:update` to a global room.

---

## Rankings System

- Redis stores rolling counters: `reaction:{characterId}:{reactionType}:{window}` (daily, weekly, all-time).
- BullMQ aggregation job runs every minute — reads Redis, persists snapshots to `RankingSnapshot` table.
- Rankings served from Redis for low latency. Postgres is the authoritative record.

---

## i18n URL Structure

- Next.js middleware handles locale detection and routing.
- Localized slugs stored in `character_translations.slug`.
- URL examples: `/en/hero/messi`, `/es/heroe/messi`, `/pt/heroi/messi`

---

## Infrastructure

```
[Internet]
    ↓ HTTPS
[Caddy — shared proxy container, /opt/proxy/Caddyfile, network: proxy]
    ├── crowdpulse.com        → crowdpulse_web:3000
    ├── admin.crowdpulse.com  → crowdpulse_admin:3001
    └── api.crowdpulse.com    → crowdpulse_api:4000
[Postgres 16] ← api
[Redis 7]     ← api (Socket.io adapter, rankings, rate limiting)
```

**Caddy notes:**
- Caddy is a single shared container on the Hetzner VPS (`/opt/proxy/`) — not deployed per project.
- All CrowdPulse app containers must join the `proxy` external network to be reachable by Caddy.
- TLS is handled automatically by Caddy (ACME/Let's Encrypt). No Certbot or manual cert management.
- After adding new domains to `/opt/proxy/Caddyfile`: `docker exec caddy caddy reload --config /etc/caddy/Caddyfile`
- VPS details and full Caddyfile are documented at `/Users/omarmelendrez/code/labs/vps-hetzner/README.md`.
