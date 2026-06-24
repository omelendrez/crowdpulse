# Conventions and Non-Negotiables

These rules apply to all agents, all sessions, and all parts of the codebase.

---

## Content Policy

- **No realistic violence.** All reactions and animations must be cartoonish, satirical, and arcade-like. No blood, weapons, physical injuries, graphic content, or harassment.
- Characters must be fictional archetypes, parody figures, or public figures treated as caricatures — never private individuals, minors, or content that could constitute harassment or threats.
- When in doubt about a character concept, reject it. Content moderation is the highest-risk area of the business.

## Language and i18n

- All user-facing strings (UI copy, emails, notifications) must go through `next-intl` — never hardcode visible text.
- Default locale: `en`. Supported from day one: `en`, `es`, `pt`.
- Localized slugs must be stored in `CharacterTranslation.slug` — URL routing must never depend on the canonical `Character.slug` alone.
- Code, variable names, enum values, log messages, and internal comments stay in **English**.

## UI

- No shadcn, no Radix, no third-party component libraries. Components are built from scratch with Tailwind CSS.
- PixiJS (or Phaser) handles all animated reaction canvases — do not attempt to animate reaction items with CSS or Framer Motion alone.
- Framer Motion is for UI transitions only (page transitions, modals, stagger animations).
- Design must be mobile-first. The PWA experience is the primary target.

### Design system (Tailwind v4 CSS tokens — defined in `globals.css` via `@theme`)

**Always hardcode dark theme — no system preference detection, no light mode.**

| Token | Value | Usage |
|---|---|---|
| `bg-bg` | `#08080f` | Page background |
| `bg-surface` | `#111119` | Cards, panels |
| `bg-surface-2` | `#1a1a26` | Elevated surfaces, hover |
| `bg-border` | `#2a2a3a` | Borders, dividers |
| `text-text` | `#f0f0fa` | Primary text |
| `text-text-secondary` | `#8080a0` | Secondary text |
| `text-text-muted` | `#50506a` | Muted/disabled text |
| `bg-accent` / `text-accent` | `#6366f1` | Primary UI accent (indigo) |
| `bg-hero` / `text-hero` | `#facc15` | Hero arena — gold |
| `bg-villain` / `text-villain` | `#f43f5e` | Villain arena — red |

**Font:** Inter (`--font-inter`) loaded via `next/font/google`. No Geist, no system fonts.

## Auth

- JWT access tokens only — no refresh tokens, no sessions.
- `role: admin` required for all admin-only routes.
- Never expose `passwordHash` in API responses.

## Database

- Never write raw SQL in app code. Use Prisma client exclusively.
- Never run `prisma migrate deploy` manually — CI/CD does it automatically on deploy.
- All IDs are cuid (Prisma default).

## Real-Time

- Reaction submissions are batched client-side (debounce window: 500ms) before being sent to the API. Never send one HTTP request per tap.
- Live counts come from Redis. Postgres is the authoritative store — not the live read path.
- Socket.io rooms are scoped per character slug: `character:{slug}`.

## Money / Numbers

- No financial calculations in the app at MVP.
- If billing logic is added later, use integer cents — never floats.

## Security

- Rate limiting on all routes. Auth endpoints have stricter limits.
- CORS: `ALLOWED_ORIGINS` env var, comma-separated. Required in production.
- Never log JWT secrets, passwords, or tokens.

## Documentation

- Update `context/current-state.md` at the end of every session that changes the product state.
- Append decisions to `context/decisions.md` when architectural or technical choices are made.
- Append a changelog entry to `docs/changelog.md` with every code change.
- Bump the affected app's `package.json` version with every change.
