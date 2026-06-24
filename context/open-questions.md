# Open Questions

Unresolved questions and pending decisions. Mark items as resolved with the date when closed.

---

## Animation Engine

- ~~**PixiJS vs Phaser:**~~ Resolved 2026-05-25 — PixiJS v8 chosen. Lighter bundle, purpose-built for 2D rendering, simple React integration. Particle burst system implemented in `ReactionCanvas.tsx`.

## Real-Time

- **Socket.io on API process or separate service?** For MVP, Socket.io co-located with NestJS is simpler. At scale, a separate process with Redis adapter is needed. What's the trigger for separating?

## Infrastructure

- **Hosting provider:** AWS, Azure, Hetzner, or other? Hetzner is the pattern from leyradar (lower cost, good EU network). Decision needed before first deploy.
- **Domain:** Is `crowdpulse.com` available and registered?

## Product

- **Authentication:** ~~Anonymous reactions for MVP (resolved 2026-05-25 — no login required, IP rate-limited).~~ Post-MVP: social login (Google/Apple) vs email/password for the accounts feature?
- **Reaction rate limit:** How many reactions can one IP send per character per hour? Need a number before implementing the rate limiter.
- **Moderation tooling:** For the World Cup MVP, characters are seeded directly — no admin portal needed. Post-MVP: what does the admin UI need?

## Legal

- **Public figures policy:** World Cup MVP uses football players/teams in a sporting context — low legal risk. For post-WC expansion to other categories (politicians, entertainers), a clear policy is needed before adding those characters.
- **Terms of Service and Privacy Policy:** Drafted before launch or at launch?

## Monetization

- **Ads vs. premium items first?** Which monetization track gets built first post-MVP?
- **Premium reaction effects:** What does a "premium" animated reaction look like vs. a standard one? Needs a design decision.
