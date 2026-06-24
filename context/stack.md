# Tech Stack

## Repository Structure

Monorepo with npm workspaces + Turborepo.

```
crowdpulse/
├── apps/
│   ├── api/        # @crowdpulse/api — NestJS REST API + Socket.io (port 4000)
│   ├── web/        # @crowdpulse/web — Next.js 16 PWA, main user-facing app (port 3001)
│   └── admin/      # @crowdpulse/admin — Next.js 16 admin portal (port 3002)
├── packages/
│   ├── database/   # @crowdpulse/database — Prisma schema + generated client
│   ├── realtime/   # @crowdpulse/realtime — Socket.io event types + room helpers
│   └── shared/     # @crowdpulse/shared — Arena, ReactionType, Locale types
├── context/        # AI harness — project context files (this folder)
├── docs/           # changelog.md
├── infra/          # docker-compose.prod.yml (production)
├── docker-compose.yml  # dev only — Postgres 16 + Redis 7
└── .env.example
```

## Frontend

| Technology | Version | Purpose |
|---|---|---|
| Next.js | 16.2.6 | Both `apps/web` and `apps/admin` — App Router |
| Tailwind CSS | v4 | Styling via `@theme` CSS tokens — no config file |
| Inter | via next/font | Primary font — `--font-inter` |
| PixiJS or Phaser | TBD | Animated reaction effects — decision pending |
| Framer Motion | TBD | UI transitions |
| next-intl | TBD | i18n — EN/ES/PT |

## Backend

| Technology | Version | Purpose |
|---|---|---|
| NestJS | 11 | REST API — modular, DI-based |
| Prisma | 6.19.3 | ORM — schema at `packages/database/prisma/schema.prisma` |
| PostgreSQL | 16 | Primary database |
| Redis | 7 | Reaction counters, ranking sorted sets, IP rate limiting |
| Socket.io | 4.x | Real-time — reaction updates, rankings broadcasts |
| ioredis | 5 | Redis client |
| class-validator | 0.15 | DTO validation |

## Infrastructure

| Technology | Purpose |
|---|---|
| Docker + Docker Compose | Infra only in dev (Postgres + Redis); all services in production |
| Caddy | Shared reverse proxy + automatic TLS — `/opt/proxy/Caddyfile`, network: `proxy` |
| GitHub Actions | CI/CD — build → push to GHCR → SSH deploy on push to `main` |

### Dev vs Production Docker split

- `docker-compose.yml` — **dev only**: Postgres 16 + Redis 7
- `infra/docker-compose.prod.yml` — **production**: all services containerized, joins `proxy` network

```bash
# Local dev
docker compose up -d
cd /Users/omarmelendrez/code/labs/crowdpulse/apps/api && npm run dev      # port 4000
cd /Users/omarmelendrez/code/labs/crowdpulse/apps/web && npm run dev      # port 3001
cd /Users/omarmelendrez/code/labs/crowdpulse/apps/admin && npm run dev    # port 3002
```

## Environment Variables (root `.env`)

Required: `DATABASE_URL`, `REDIS_URL`, `PORT`, `ALLOWED_ORIGINS`

Optional: `WEB_URL`, `ADMIN_URL`

Note: `JWT_SECRET` is not needed for MVP — no auth. Remove when building auth post-WC.

## Build Order

Prisma generate must run first. Then packages in dependency order:

```bash
cd /Users/omarmelendrez/code/labs/crowdpulse/packages/database && npx prisma generate
cd /Users/omarmelendrez/code/labs/crowdpulse/packages/shared && npm run build
cd /Users/omarmelendrez/code/labs/crowdpulse/packages/realtime && npm run build
cd /Users/omarmelendrez/code/labs/crowdpulse/packages/database && npm run build
```

## Phase 2 (after MVP validation)

| Technology | Purpose |
|---|---|
| React Native + Expo | Native iOS and Android apps |
| JWT auth | User accounts, XP, badges |
| BullMQ | Background jobs for ranking aggregation at scale |
