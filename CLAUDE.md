# CLAUDE.md

This file is the entry point for every Claude Code session. Read it fully before doing any work.

## Context files

All project context lives in the `context/` folder. Read these at the start of every session:

- @context/project.md — what CrowdPulse is, the problem it solves, arenas, target audience, monetization
- @context/stack.md — full tech stack, repo structure, env vars, build order
- @context/architecture.md — system design, API routes, real-time layer, ranking pipeline, infra layout
- @context/database.md — full schema with explanations
- @context/conventions.md — non-negotiable rules: content policy, language, UI, auth, AI usage, security
- @context/current-state.md — current phase, what is built, what is next, known issues
- @context/decisions.md — architectural decisions already made and why
- @context/open-questions.md — unresolved questions and pending decisions

## Subagents

When spawning any subagent, include the bootstrap block from @context/agent-bootstrap.md at the top of the prompt.

## Mandatory behaviors

### During the session
- All user-facing content (UI copy, notifications, emails) must be in **English** (default). Spanish and Portuguese via i18n — never hardcode strings.
- **Never portray realistic violence.** All interactions must remain cartoonish, satirical, and arcade-like. No blood, weapons, physical injuries, or graphic content.
- Characters are **admin-curated only** — users cannot submit or suggest characters.
- Always use absolute paths in Bash commands.

## Development Commands

### Start infrastructure (local dev)
```bash
docker compose up -d        # Postgres 16 + Redis 7
```

### Run apps (on host — fast HMR)
```bash
cd /Users/omarmelendrez/code/labs/crowdpulse/apps/api && npm run dev      # port 3000 (NestJS default)
cd /Users/omarmelendrez/code/labs/crowdpulse/apps/web && npm run dev      # port 3000 → set PORT=3001
cd /Users/omarmelendrez/code/labs/crowdpulse/apps/admin && npm run dev    # port 3002
```

### Build order (packages first)
```bash
cd /Users/omarmelendrez/code/labs/crowdpulse/packages/database && npx prisma generate
cd /Users/omarmelendrez/code/labs/crowdpulse/packages/shared && npm run build
cd /Users/omarmelendrez/code/labs/crowdpulse/packages/realtime && npm run build
cd /Users/omarmelendrez/code/labs/crowdpulse/packages/database && npm run build
```

### Database
```bash
cd /Users/omarmelendrez/code/labs/crowdpulse/packages/database && npm run db:migrate   # create/run migrations
cd /Users/omarmelendrez/code/labs/crowdpulse/packages/database && npm run db:generate  # regenerate Prisma client
cd /Users/omarmelendrez/code/labs/crowdpulse/packages/database && npm run db:seed      # seed WC teams + players
```

---

### At the end of every session
- Update `context/current-state.md` with today's date if product state changed.
- Append decisions made to `context/decisions.md`.
- Append a changelog entry to `docs/changelog.md`.
- Bump the affected app's `package.json` version.
