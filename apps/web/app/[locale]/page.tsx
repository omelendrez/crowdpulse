import { getTranslations } from 'next-intl/server';
import { getCharacters, type CharacterDto } from '@/lib/api';
import { CharacterCard } from '@/components/CharacterCard';
import { getCharacterKind } from '@/lib/characters';

function partition(characters: CharacterDto[]) {
  const teams = characters.filter((c) => getCharacterKind(c.imageUrl) === 'team');
  const players = characters.filter((c) => getCharacterKind(c.imageUrl) === 'player');
  return { teams, players };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations('home');

  let heroes: CharacterDto[] = [];
  let villains: CharacterDto[] = [];

  try {
    const data = await getCharacters(locale);
    heroes = data.heroes;
    villains = data.villains;
  } catch {
    // API not reachable — show empty state
  }

  const heroTeams = heroes.filter((c) => getCharacterKind(c.imageUrl) === 'team');
  const heroPlayers = heroes.filter((c) => getCharacterKind(c.imageUrl) === 'player');
  const villainPlayers = villains.filter((c) => getCharacterKind(c.imageUrl) === 'player');

  return (
    <main className="flex-1 max-w-5xl mx-auto w-full px-4 py-8 flex flex-col gap-12">
      <header className="text-center flex flex-col gap-2">
        <h1 className="text-4xl font-black tracking-tight text-text">
          {t('title')}
        </h1>
        <p className="text-text-secondary">{t('subtitle')}</p>
      </header>

      {/* HEROES */}
      <section className="flex flex-col gap-8">
        <h2 className="text-xl font-bold text-hero flex items-center gap-2">
          <span>⭐</span> {t('heroesTitle')}
        </h2>

        {heroPlayers.length > 0 && (
          <div className="flex flex-col gap-3">
            <h3 className="text-sm font-semibold text-text-secondary uppercase tracking-wider">
              Players
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
              {heroPlayers.map((c, i) => (
                <CharacterCard key={c.id} character={c} locale={locale} rank={i} />
              ))}
            </div>
          </div>
        )}

        {heroTeams.length > 0 && (
          <div className="flex flex-col gap-3">
            <h3 className="text-sm font-semibold text-text-secondary uppercase tracking-wider">
              National Teams
            </h3>
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
              {heroTeams.map((c, i) => (
                <CharacterCard key={c.id} character={c} locale={locale} rank={i} />
              ))}
            </div>
          </div>
        )}
      </section>

      {/* VILLAINS */}
      {villainPlayers.length > 0 && (
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-bold text-villain flex items-center gap-2">
            <span>💀</span> {t('villainsTitle')}
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {villainPlayers.map((c, i) => (
              <CharacterCard key={c.id} character={c} locale={locale} rank={i} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
