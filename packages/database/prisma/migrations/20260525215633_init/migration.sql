-- CreateEnum
CREATE TYPE "Arena" AS ENUM ('hero', 'villain');

-- CreateEnum
CREATE TYPE "ReactionType" AS ENUM ('hearts', 'flowers', 'crowns', 'confetti', 'tomatoes', 'slime', 'eggs', 'boos');

-- CreateEnum
CREATE TYPE "RankingWindow" AS ENUM ('daily', 'weekly', 'allTime');

-- CreateTable
CREATE TABLE "Character" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "imageUrl" TEXT NOT NULL,
    "arena" "Arena" NOT NULL,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "featuredAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Character_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CharacterTranslation" (
    "id" TEXT NOT NULL,
    "characterId" TEXT NOT NULL,
    "locale" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,

    CONSTRAINT "CharacterTranslation_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Reaction" (
    "id" TEXT NOT NULL,
    "characterId" TEXT NOT NULL,
    "type" "ReactionType" NOT NULL,
    "count" INTEGER NOT NULL DEFAULT 1,
    "ip" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Reaction_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "RankingSnapshot" (
    "id" TEXT NOT NULL,
    "characterId" TEXT NOT NULL,
    "window" "RankingWindow" NOT NULL,
    "score" INTEGER NOT NULL,
    "rank" INTEGER,
    "snapshotAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "RankingSnapshot_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Character_slug_key" ON "Character"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "CharacterTranslation_characterId_locale_key" ON "CharacterTranslation"("characterId", "locale");

-- CreateIndex
CREATE UNIQUE INDEX "CharacterTranslation_locale_slug_key" ON "CharacterTranslation"("locale", "slug");

-- CreateIndex
CREATE INDEX "Reaction_characterId_type_idx" ON "Reaction"("characterId", "type");

-- CreateIndex
CREATE INDEX "Reaction_ip_createdAt_idx" ON "Reaction"("ip", "createdAt");

-- CreateIndex
CREATE INDEX "RankingSnapshot_window_score_idx" ON "RankingSnapshot"("window", "score");

-- CreateIndex
CREATE INDEX "RankingSnapshot_characterId_window_idx" ON "RankingSnapshot"("characterId", "window");

-- AddForeignKey
ALTER TABLE "CharacterTranslation" ADD CONSTRAINT "CharacterTranslation_characterId_fkey" FOREIGN KEY ("characterId") REFERENCES "Character"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Reaction" ADD CONSTRAINT "Reaction_characterId_fkey" FOREIGN KEY ("characterId") REFERENCES "Character"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RankingSnapshot" ADD CONSTRAINT "RankingSnapshot_characterId_fkey" FOREIGN KEY ("characterId") REFERENCES "Character"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
