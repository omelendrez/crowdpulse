# Database Schema

Prisma schema lives at `packages/database/prisma/schema.prisma`. All IDs are cuid. All timestamps use `@default(now())` and `@updatedAt`.

---

## Core Models

### User
```prisma
model User {
  id            String   @id @default(cuid())
  email         String   @unique
  passwordHash  String
  username      String   @unique
  role          Role     @default(user)  // user | admin
  xp            Int      @default(0)
  level         Int      @default(1)
  streak        Int      @default(0)
  lastActiveAt  DateTime?
  locale        String   @default("en")
  reactions     Reaction[]
  badges        UserBadge[]
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt
}
```

### Character
```prisma
model Character {
  id            String   @id @default(cuid())
  slug          String   @unique          // canonical slug (en)
  imageUrl      String
  arena         Arena                     // hero | villain
  active        Boolean  @default(true)
  featuredAt    DateTime?                 // set when character is "of the day"
  translations  CharacterTranslation[]
  reactions     Reaction[]
  rankingSnapshots RankingSnapshot[]
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt
}

enum Arena {
  hero
  villain
}
```

### CharacterTranslation
```prisma
model CharacterTranslation {
  id          String    @id @default(cuid())
  characterId String
  character   Character @relation(fields: [characterId], references: [id], onDelete: Cascade)
  locale      String    // en | es | pt
  slug        String                      // localized URL slug
  name        String
  description String?

  @@unique([characterId, locale])
  @@unique([locale, slug])
}
```

### Reaction
```prisma
model Reaction {
  id           String       @id @default(cuid())
  userId       String
  user         User         @relation(fields: [userId], references: [id])
  characterId  String
  character    Character    @relation(fields: [characterId], references: [id])
  type         ReactionType // hearts | flowers | crowns | confetti | tomatoes | slime | eggs | boos
  count        Int          @default(1)  // batched submissions
  createdAt    DateTime     @default(now())

  @@index([characterId, type])
  @@index([userId, createdAt])
}

enum ReactionType {
  hearts
  flowers
  crowns
  confetti
  tomatoes
  slime
  eggs
  boos
}
```

### RankingSnapshot
```prisma
model RankingSnapshot {
  id          String    @id @default(cuid())
  characterId String
  character   Character @relation(fields: [characterId], references: [id])
  window      Window    // daily | weekly | allTime
  score       Int
  rank        Int?
  snapshotAt  DateTime  @default(now())

  @@index([window, score])
  @@index([characterId, window])
}

enum Window {
  daily
  weekly
  allTime
}
```

### DailyEvent
```prisma
model DailyEvent {
  id          String    @id @default(cuid())
  characterId String
  date        DateTime  // date of the event (date-only, no time)
  title       String?   // e.g. "Hero of the Day", "Meme Friday"
  active      Boolean   @default(true)
  createdAt   DateTime  @default(now())

  @@unique([date])
}
```

### Badge / UserBadge
```prisma
model Badge {
  id          String      @id @default(cuid())
  slug        String      @unique  // e.g. "first_reaction", "streak_7"
  nameEn      String
  descriptionEn String
  imageUrl    String
  users       UserBadge[]
}

model UserBadge {
  id        String   @id @default(cuid())
  userId    String
  user      User     @relation(fields: [userId], references: [id])
  badgeId   String
  badge     Badge    @relation(fields: [badgeId], references: [id])
  awardedAt DateTime @default(now())

  @@unique([userId, badgeId])
}
```

---

## Notes

- Never write raw SQL in app code — use Prisma client exclusively.
- Never run `prisma migrate deploy` manually — CI/CD handles it.
- Reaction counts are also cached in Redis for real-time performance. Postgres is the authoritative record.
- `CharacterTranslation.slug` must be unique per locale — enforced by the `@@unique([locale, slug])` constraint.
