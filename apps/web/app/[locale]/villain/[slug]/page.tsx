import { notFound, redirect } from 'next/navigation';
import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { getCharacter } from '@/lib/api';
import { CharacterReactions } from '@/components/CharacterReactions';
import { ShareButton } from '@/components/ShareButton';
import Image from 'next/image';

export default async function VillainPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const t = await getTranslations('character');

  let character;
  try {
    character = await getCharacter(slug, locale);
  } catch {
    notFound();
  }

  // If the community flipped this character to hero, redirect
  if (character.arena !== 'villain') {
    redirect(`/${locale}/hero/${character.localizedSlug}`);
  }

  return (
    <main className="flex-1 max-w-lg mx-auto w-full px-4 py-8 flex flex-col gap-8">
      <Link
        href={`/${locale}`}
        className="text-sm text-text-secondary hover:text-text transition-colors w-fit"
      >
        ← {t('backToHome')}
      </Link>

      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-villain/10 text-villain uppercase tracking-wider">
              Villain
            </span>
          </div>
          <h1 className="text-3xl font-black text-text">{character.name}</h1>
          {character.description && (
            <p className="text-text-secondary">{character.description}</p>
          )}
        </div>

        <div className="relative w-full aspect-square rounded-2xl bg-surface-2 overflow-hidden">
          <Image
            src={character.imageUrl}
            alt={character.name}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, 512px"
            priority
          />
        </div>

        <CharacterReactions character={character} locale={locale} />
        <ShareButton characterName={character.name} arena={character.arena} />
      </div>
    </main>
  );
}
