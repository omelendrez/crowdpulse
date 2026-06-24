import { PrismaClient, Arena } from '@prisma/client';

const prisma = new PrismaClient();

interface Translation {
  locale: string;
  slug: string;
  name: string;
  description?: string;
}

interface CharacterSeed {
  slug: string;
  imageUrl: string;
  arena: Arena;
  translations: Translation[];
}

function t(slug: string): string {
  return `/images/teams/${slug}.png`;
}

function p(slug: string): string {
  return `/images/players/${slug}.jpg`;
}

// ─── NATIONAL TEAMS (48) ─────────────────────────────────────────────────────

const teams: CharacterSeed[] = [
  // CONMEBOL (6)
  {
    slug: 'argentina',
    imageUrl: t('argentina'),
    arena: Arena.hero,
    translations: [
      { locale: 'en', slug: 'argentina', name: 'Argentina', description: 'Defending world champions and South American giants.' },
      { locale: 'es', slug: 'argentina', name: 'Argentina', description: 'Campeones del mundo y gigantes del fútbol sudamericano.' },
      { locale: 'pt', slug: 'argentina', name: 'Argentina', description: 'Campeões mundiais e gigantes do futebol sul-americano.' },
    ],
  },
  {
    slug: 'brazil',
    imageUrl: t('brazil'),
    arena: Arena.hero,
    translations: [
      { locale: 'en', slug: 'brazil', name: 'Brazil', description: 'Five-time world champions — the most successful football nation.' },
      { locale: 'es', slug: 'brasil', name: 'Brasil', description: 'Pentacampeones del mundo — la nación más exitosa del fútbol.' },
      { locale: 'pt', slug: 'brasil', name: 'Brasil', description: 'Pentacampeões mundiais — a nação mais vitoriosa do futebol.' },
    ],
  },
  {
    slug: 'colombia',
    imageUrl: t('colombia'),
    arena: Arena.hero,
    translations: [
      { locale: 'en', slug: 'colombia', name: 'Colombia', description: "One of South America's most exciting attacking sides." },
      { locale: 'es', slug: 'colombia', name: 'Colombia', description: 'Uno de los equipos ofensivos más emocionantes de Sudamérica.' },
      { locale: 'pt', slug: 'colombia', name: 'Colômbia', description: 'Um dos times mais emocionantes da América do Sul.' },
    ],
  },
  {
    slug: 'ecuador',
    imageUrl: t('ecuador'),
    arena: Arena.hero,
    translations: [
      { locale: 'en', slug: 'ecuador', name: 'Ecuador', description: 'Young, energetic, and ready to surprise the world.' },
      { locale: 'es', slug: 'ecuador', name: 'Ecuador', description: 'Joven, enérgico y listo para sorprender al mundo.' },
      { locale: 'pt', slug: 'equador', name: 'Equador', description: 'Jovem, enérgico e pronto para surpreender o mundo.' },
    ],
  },
  {
    slug: 'paraguay',
    imageUrl: t('paraguay'),
    arena: Arena.hero,
    translations: [
      { locale: 'en', slug: 'paraguay', name: 'Paraguay', description: 'Los Guaraníes — gritty defensive warriors back on the world stage.' },
      { locale: 'es', slug: 'paraguay', name: 'Paraguay', description: 'Los Guaraníes — guerreros defensivos y tenaces de regreso al escenario mundial.' },
      { locale: 'pt', slug: 'paraguai', name: 'Paraguai', description: 'Los Guaraníes — guerreiros defensivos e tenaces de volta ao palco mundial.' },
    ],
  },
  {
    slug: 'uruguay',
    imageUrl: t('uruguay'),
    arena: Arena.hero,
    translations: [
      { locale: 'en', slug: 'uruguay', name: 'Uruguay', description: 'La Celeste — compact, fierce, and tournament-tested veterans.' },
      { locale: 'es', slug: 'uruguay', name: 'Uruguay', description: 'La Celeste — compacta, feroz y con experiencia en torneos.' },
      { locale: 'pt', slug: 'uruguai', name: 'Uruguai', description: 'La Celeste — compacta, feroz e experiente em torneios.' },
    ],
  },

  // UEFA (16)
  {
    slug: 'austria',
    imageUrl: t('austria'),
    arena: Arena.hero,
    translations: [
      { locale: 'en', slug: 'austria', name: 'Austria', description: 'Rapid, direct, and consistently punching above their weight.' },
      { locale: 'es', slug: 'austria', name: 'Austria', description: 'Rápida, directa y constantemente por encima de su peso.' },
      { locale: 'pt', slug: 'austria', name: 'Áustria', description: 'Rápida, direta e constantemente acima do esperado.' },
    ],
  },
  {
    slug: 'belgium',
    imageUrl: t('belgium'),
    arena: Arena.hero,
    translations: [
      { locale: 'en', slug: 'belgium', name: 'Belgium', description: 'Red Devils — experienced, clinical, and tournament-dangerous.' },
      { locale: 'es', slug: 'belgica', name: 'Bélgica', description: 'Diablos Rojos — experimentados, clínicos y peligrosos en torneos.' },
      { locale: 'pt', slug: 'belgica', name: 'Bélgica', description: 'Diabos Vermelhos — experientes, clínicos e perigosos em torneios.' },
    ],
  },
  {
    slug: 'bosnia-herzegovina',
    imageUrl: t('bosnia-herzegovina'),
    arena: Arena.hero,
    translations: [
      { locale: 'en', slug: 'bosnia-herzegovina', name: 'Bosnia and Herzegovina', description: 'The Dragons — making history in their first World Cup appearance.' },
      { locale: 'es', slug: 'bosnia-herzegovina', name: 'Bosnia y Herzegovina', description: 'Los Dragones — haciendo historia en su primera aparición mundialista.' },
      { locale: 'pt', slug: 'bosnia-herzegovina', name: 'Bósnia e Herzegovina', description: 'Os Dragões — fazendo história em sua primeira participação na Copa.' },
    ],
  },
  {
    slug: 'croatia',
    imageUrl: t('croatia'),
    arena: Arena.hero,
    translations: [
      { locale: 'en', slug: 'croatia', name: 'Croatia', description: 'Vatreni — overachievers with a fighting spirit that defies the odds.' },
      { locale: 'es', slug: 'croacia', name: 'Croacia', description: 'Vatreni — superadores con un espíritu luchador que desafía las probabilidades.' },
      { locale: 'pt', slug: 'croacia', name: 'Croácia', description: 'Vatreni — guerreiros com espírito de luta que desafiam as probabilidades.' },
    ],
  },
  {
    slug: 'czech-republic',
    imageUrl: t('czech-republic'),
    arena: Arena.hero,
    translations: [
      { locale: 'en', slug: 'czech-republic', name: 'Czechia', description: 'Lvi — organized, disciplined, and quietly dangerous.' },
      { locale: 'es', slug: 'republica-checa', name: 'Chequia', description: 'Lvi — organizados, disciplinados y silenciosamente peligrosos.' },
      { locale: 'pt', slug: 'republica-tcheca', name: 'Tchéquia', description: 'Lvi — organizados, disciplinados e silenciosamente perigosos.' },
    ],
  },
  {
    slug: 'england',
    imageUrl: t('england'),
    arena: Arena.hero,
    translations: [
      { locale: 'en', slug: 'england', name: 'England', description: 'The Three Lions — chasing glory with a golden generation.' },
      { locale: 'es', slug: 'inglaterra', name: 'Inglaterra', description: 'Los Tres Leones — persiguiendo la gloria con una generación dorada.' },
      { locale: 'pt', slug: 'inglaterra', name: 'Inglaterra', description: 'Os Três Leões — buscando a glória com uma geração dourada.' },
    ],
  },
  {
    slug: 'france',
    imageUrl: t('france'),
    arena: Arena.hero,
    translations: [
      { locale: 'en', slug: 'france', name: 'France', description: 'Les Bleus — stacked with world-class talent at every position.' },
      { locale: 'es', slug: 'francia', name: 'Francia', description: 'Les Bleus — repletos de talento de primer nivel en cada posición.' },
      { locale: 'pt', slug: 'franca', name: 'França', description: 'Les Bleus — repletos de talento de alto nível em todas as posições.' },
    ],
  },
  {
    slug: 'germany',
    imageUrl: t('germany'),
    arena: Arena.hero,
    translations: [
      { locale: 'en', slug: 'germany', name: 'Germany', description: 'Die Mannschaft — rebuilt and hungry, four-time world champions.' },
      { locale: 'es', slug: 'alemania', name: 'Alemania', description: 'Die Mannschaft — reconstruida y hambrienta, cuatro veces campeones del mundo.' },
      { locale: 'pt', slug: 'alemanha', name: 'Alemanha', description: 'Die Mannschaft — reconstruída e faminta, tetracampeão mundial.' },
    ],
  },
  {
    slug: 'netherlands',
    imageUrl: t('netherlands'),
    arena: Arena.hero,
    translations: [
      { locale: 'en', slug: 'netherlands', name: 'Netherlands', description: 'Oranje — tradition, technique, and total football DNA.' },
      { locale: 'es', slug: 'paises-bajos', name: 'Países Bajos', description: 'Oranje — tradición, técnica y ADN de fútbol total.' },
      { locale: 'pt', slug: 'paises-baixos', name: 'Países Baixos', description: 'Oranje — tradição, técnica e o DNA do futebol total.' },
    ],
  },
  {
    slug: 'norway',
    imageUrl: t('norway'),
    arena: Arena.hero,
    translations: [
      { locale: 'en', slug: 'norway', name: 'Norway', description: 'Viking Warriors — Haaland leads Norway on their World Cup debut.' },
      { locale: 'es', slug: 'noruega', name: 'Noruega', description: 'Guerreros Vikingos — Haaland lidera a Noruega en su debut mundialista.' },
      { locale: 'pt', slug: 'noruega', name: 'Noruega', description: 'Guerreiros Vikings — Haaland lidera a Noruega em sua estreia na Copa.' },
    ],
  },
  {
    slug: 'portugal',
    imageUrl: t('portugal'),
    arena: Arena.hero,
    translations: [
      { locale: 'en', slug: 'portugal', name: 'Portugal', description: "A golden new generation carries Portugal's hopes into 2026." },
      { locale: 'es', slug: 'portugal', name: 'Portugal', description: 'Una nueva generación dorada lleva las esperanzas de Portugal al 2026.' },
      { locale: 'pt', slug: 'portugal', name: 'Portugal', description: 'Uma nova geração dourada carrega as esperanças de Portugal em 2026.' },
    ],
  },
  {
    slug: 'scotland',
    imageUrl: t('scotland'),
    arena: Arena.hero,
    translations: [
      { locale: 'en', slug: 'scotland', name: 'Scotland', description: "The Tartan Army — Scotland's brave side back on the world stage." },
      { locale: 'es', slug: 'escocia', name: 'Escocia', description: 'El Ejército Tartan — el valiente equipo escocés de vuelta al escenario mundial.' },
      { locale: 'pt', slug: 'escocia', name: 'Escócia', description: 'O Exército Tartan — o corajoso time escocês de volta ao palco mundial.' },
    ],
  },
  {
    slug: 'spain',
    imageUrl: t('spain'),
    arena: Arena.hero,
    translations: [
      { locale: 'en', slug: 'spain', name: 'Spain', description: 'La Roja — reigning European champions, beautiful football incarnate.' },
      { locale: 'es', slug: 'espana', name: 'España', description: 'La Roja — actuales campeones de Europa, fútbol bonito hecho arte.' },
      { locale: 'pt', slug: 'espanha', name: 'Espanha', description: 'La Roja — campeões europeus, futebol bonito personificado.' },
    ],
  },
  {
    slug: 'sweden',
    imageUrl: t('sweden'),
    arena: Arena.hero,
    translations: [
      { locale: 'en', slug: 'sweden', name: 'Sweden', description: 'Blågult — Scandinavian precision and tournament pedigree return.' },
      { locale: 'es', slug: 'suecia', name: 'Suecia', description: 'Blågult — precisión escandinava y experiencia mundialista de regreso.' },
      { locale: 'pt', slug: 'suecia', name: 'Suécia', description: 'Blågult — precisão escandinava e tradição em Copas de volta.' },
    ],
  },
  {
    slug: 'switzerland',
    imageUrl: t('switzerland'),
    arena: Arena.hero,
    translations: [
      { locale: 'en', slug: 'switzerland', name: 'Switzerland', description: 'Nati — the ultimate tournament gatecrashers of European football.' },
      { locale: 'es', slug: 'suiza', name: 'Suiza', description: 'Nati — los mejores sorprendentes del fútbol europeo en torneos.' },
      { locale: 'pt', slug: 'suica', name: 'Suíça', description: 'Nati — os maiores azarões do futebol europeu em torneios.' },
    ],
  },
  {
    slug: 'turkey',
    imageUrl: t('turkey'),
    arena: Arena.hero,
    translations: [
      { locale: 'en', slug: 'turkey', name: 'Türkiye', description: 'Ay-Yıldızlılar — passionate, unpredictable, and full of flair.' },
      { locale: 'es', slug: 'turquia', name: 'Turquía', description: 'Ay-Yıldızlılar — apasionados, impredecibles y llenos de arte.' },
      { locale: 'pt', slug: 'turquia', name: 'Turquia', description: 'Ay-Yıldızlılar — apaixonados, imprevisíveis e cheios de talento.' },
    ],
  },

  // CONCACAF (6)
  {
    slug: 'canada',
    imageUrl: t('canada'),
    arena: Arena.hero,
    translations: [
      { locale: 'en', slug: 'canada', name: 'Canada', description: 'Les Rouges — a rising football nation hosting on home ground.' },
      { locale: 'es', slug: 'canada', name: 'Canadá', description: 'Les Rouges — una nación futbolística en ascenso como anfitriona.' },
      { locale: 'pt', slug: 'canada', name: 'Canadá', description: 'Les Rouges — uma nação de futebol em ascensão jogando em casa.' },
    ],
  },
  {
    slug: 'curacao',
    imageUrl: t('curacao'),
    arena: Arena.hero,
    translations: [
      { locale: 'en', slug: 'curacao', name: 'Curaçao', description: 'Proud Lions — the Caribbean island making World Cup history.' },
      { locale: 'es', slug: 'curacao', name: 'Curazao', description: 'Leones Orgullosos — la isla caribeña haciendo historia en el Mundial.' },
      { locale: 'pt', slug: 'curacao', name: 'Curaçao', description: 'Leões Orgulhosos — a ilha caribenha fazendo história na Copa.' },
    ],
  },
  {
    slug: 'haiti',
    imageUrl: t('haiti'),
    arena: Arena.hero,
    translations: [
      { locale: 'en', slug: 'haiti', name: 'Haiti', description: 'Les Grenadiers — Caribbean warriors returning to the world stage.' },
      { locale: 'es', slug: 'haiti', name: 'Haití', description: 'Los Granaderos — guerreros caribeños de regreso al escenario mundial.' },
      { locale: 'pt', slug: 'haiti', name: 'Haiti', description: 'Les Grenadiers — guerreiros caribenhos de volta ao palco mundial.' },
    ],
  },
  {
    slug: 'mexico',
    imageUrl: t('mexico'),
    arena: Arena.hero,
    translations: [
      { locale: 'en', slug: 'mexico', name: 'Mexico', description: 'El Tri — passionate fanbase, historic rivals, and World Cup veterans.' },
      { locale: 'es', slug: 'mexico', name: 'México', description: 'El Tri — fanáticos apasionados, rivales históricos y veteranos del Mundial.' },
      { locale: 'pt', slug: 'mexico', name: 'México', description: 'El Tri — torcida apaixonada, rivais históricos e veteranos da Copa.' },
    ],
  },
  {
    slug: 'panama',
    imageUrl: t('panama'),
    arena: Arena.hero,
    translations: [
      { locale: 'en', slug: 'panama', name: 'Panama', description: 'Los Canaleros — punchy, physical, and full of regional pride.' },
      { locale: 'es', slug: 'panama', name: 'Panamá', description: 'Los Canaleros — combativos, físicos y llenos de orgullo regional.' },
      { locale: 'pt', slug: 'panama', name: 'Panamá', description: 'Los Canaleros — combativos, físicos e cheios de orgulho regional.' },
    ],
  },
  {
    slug: 'usa',
    imageUrl: t('usa'),
    arena: Arena.hero,
    translations: [
      { locale: 'en', slug: 'usa', name: 'USA', description: 'Stars & Stripes — young, athletic, and playing on home soil.' },
      { locale: 'es', slug: 'estados-unidos', name: 'Estados Unidos', description: 'Las Barras y Estrellas — jóvenes, atléticos y jugando en casa.' },
      { locale: 'pt', slug: 'estados-unidos', name: 'Estados Unidos', description: 'As Barras e Estrelas — jovens, atléticos e jogando em casa.' },
    ],
  },

  // CAF (10)
  {
    slug: 'algeria',
    imageUrl: t('algeria'),
    arena: Arena.hero,
    translations: [
      { locale: 'en', slug: 'algeria', name: 'Algeria', description: 'Desert Foxes — technical, fast, and constantly underestimated.' },
      { locale: 'es', slug: 'argelia', name: 'Argelia', description: 'Zorros del Desierto — técnicos, rápidos e infravalorados.' },
      { locale: 'pt', slug: 'argelia', name: 'Argélia', description: 'Raposas do Deserto — técnicos, rápidos e constantemente subestimados.' },
    ],
  },
  {
    slug: 'cabo-verde',
    imageUrl: t('cabo-verde'),
    arena: Arena.hero,
    translations: [
      { locale: 'en', slug: 'cabo-verde', name: 'Cabo Verde', description: 'Blue Sharks — Atlantic island debutants making their first World Cup splash.' },
      { locale: 'es', slug: 'cabo-verde', name: 'Cabo Verde', description: 'Tiburones Azules — debutantes de la isla atlántica en su primer Mundial.' },
      { locale: 'pt', slug: 'cabo-verde', name: 'Cabo Verde', description: 'Tubarões Azuis — estreantes da ilha atlântica na sua primeira Copa.' },
    ],
  },
  {
    slug: 'congo-dr',
    imageUrl: t('congo-dr'),
    arena: Arena.hero,
    translations: [
      { locale: 'en', slug: 'congo-dr', name: 'Congo DR', description: "The Leopards — Central Africa's football giant roars back." },
      { locale: 'es', slug: 'congo-rd', name: 'Congo RD', description: 'Los Leopardos — el gigante futbolístico de África Central ruge de nuevo.' },
      { locale: 'pt', slug: 'congo-rd', name: 'Congo RD', description: 'Os Leopardos — o gigante do futebol da África Central ruge novamente.' },
    ],
  },
  {
    slug: 'ivory-coast',
    imageUrl: t('ivory-coast'),
    arena: Arena.hero,
    translations: [
      { locale: 'en', slug: 'ivory-coast', name: 'Ivory Coast', description: 'Elephants — powerful, skilled, West African powerhouse.' },
      { locale: 'es', slug: 'costa-de-marfil', name: 'Costa de Marfil', description: 'Elefantes — poderosos, habilidosos, potencia del África Occidental.' },
      { locale: 'pt', slug: 'costa-do-marfim', name: 'Costa do Marfim', description: 'Elefantes — poderosos, habilidosos, potência da África Ocidental.' },
    ],
  },
  {
    slug: 'egypt',
    imageUrl: t('egypt'),
    arena: Arena.hero,
    translations: [
      { locale: 'en', slug: 'egypt', name: 'Egypt', description: "Pharaohs — one of Africa's most decorated football nations." },
      { locale: 'es', slug: 'egipto', name: 'Egipto', description: 'Faraones — una de las naciones africanas más laureadas del fútbol.' },
      { locale: 'pt', slug: 'egito', name: 'Egito', description: 'Faraós — uma das nações africanas mais tituladas do futebol.' },
    ],
  },
  {
    slug: 'ghana',
    imageUrl: t('ghana'),
    arena: Arena.hero,
    translations: [
      { locale: 'en', slug: 'ghana', name: 'Ghana', description: "Black Stars — West Africa's iconic football nation shines again." },
      { locale: 'es', slug: 'ghana', name: 'Ghana', description: 'Estrellas Negras — la icónica nación futbolística de África Occidental brilla de nuevo.' },
      { locale: 'pt', slug: 'gana', name: 'Gana', description: 'Estrelas Negras — a icônica nação de futebol da África Ocidental brilha novamente.' },
    ],
  },
  {
    slug: 'morocco',
    imageUrl: t('morocco'),
    arena: Arena.hero,
    translations: [
      { locale: 'en', slug: 'morocco', name: 'Morocco', description: 'Atlas Lions — the African giants who shocked the world in Qatar.' },
      { locale: 'es', slug: 'marruecos', name: 'Marruecos', description: 'Leones del Atlas — los gigantes africanos que sorprendieron al mundo en Catar.' },
      { locale: 'pt', slug: 'marrocos', name: 'Marrocos', description: 'Leões do Atlas — os gigantes africanos que surpreenderam o mundo no Qatar.' },
    ],
  },
  {
    slug: 'senegal',
    imageUrl: t('senegal'),
    arena: Arena.hero,
    translations: [
      { locale: 'en', slug: 'senegal', name: 'Senegal', description: "Lions of Teranga — Africa's most dynamic attacking team." },
      { locale: 'es', slug: 'senegal', name: 'Senegal', description: 'Leones de la Teranga — el equipo ofensivo más dinámico de África.' },
      { locale: 'pt', slug: 'senegal', name: 'Senegal', description: 'Leões da Teranga — o time ofensivo mais dinâmico da África.' },
    ],
  },
  {
    slug: 'south-africa',
    imageUrl: t('south-africa'),
    arena: Arena.hero,
    translations: [
      { locale: 'en', slug: 'south-africa', name: 'South Africa', description: 'Bafana Bafana — the 2010 host nation returns to the world stage.' },
      { locale: 'es', slug: 'sudafrica', name: 'Sudáfrica', description: 'Bafana Bafana — la nación anfitriona de 2010 vuelve al escenario mundial.' },
      { locale: 'pt', slug: 'africa-do-sul', name: 'África do Sul', description: 'Bafana Bafana — o anfitrião de 2010 retorna ao cenário mundial.' },
    ],
  },
  {
    slug: 'tunisia',
    imageUrl: t('tunisia'),
    arena: Arena.hero,
    translations: [
      { locale: 'en', slug: 'tunisia', name: 'Tunisia', description: 'Eagles of Carthage — proud North African competitors.' },
      { locale: 'es', slug: 'tunez', name: 'Túnez', description: 'Águilas de Cartago — orgullosos competidores del norte de África.' },
      { locale: 'pt', slug: 'tunisia', name: 'Tunísia', description: 'Águias de Cartago — orgulhosos competidores do norte africano.' },
    ],
  },

  // AFC (9)
  {
    slug: 'australia',
    imageUrl: t('australia'),
    arena: Arena.hero,
    translations: [
      { locale: 'en', slug: 'australia', name: 'Australia', description: 'Socceroos — fearless underdogs with a never-say-die attitude.' },
      { locale: 'es', slug: 'australia', name: 'Australia', description: 'Socceroos — valientes underdogs con actitud de nunca rendirse.' },
      { locale: 'pt', slug: 'australia', name: 'Austrália', description: 'Socceroos — azarões destemidos com atitude de nunca desistir.' },
    ],
  },
  {
    slug: 'iran',
    imageUrl: t('iran'),
    arena: Arena.hero,
    translations: [
      { locale: 'en', slug: 'iran', name: 'Iran', description: "Team Melli — Asia's most experienced World Cup side." },
      { locale: 'es', slug: 'iran', name: 'Irán', description: 'Team Melli — el equipo asiático más experimentado en Mundiales.' },
      { locale: 'pt', slug: 'ira', name: 'Irã', description: 'Team Melli — o time asiático mais experiente em Copas do Mundo.' },
    ],
  },
  {
    slug: 'iraq',
    imageUrl: t('iraq'),
    arena: Arena.hero,
    translations: [
      { locale: 'en', slug: 'iraq', name: 'Iraq', description: 'Lions of Mesopotamia — Iraq making their historic World Cup return.' },
      { locale: 'es', slug: 'irak', name: 'Irak', description: 'Leones de Mesopotamia — Irak en su histórico regreso al Mundial.' },
      { locale: 'pt', slug: 'iraque', name: 'Iraque', description: 'Leões da Mesopotâmia — o histórico retorno do Iraque à Copa.' },
    ],
  },
  {
    slug: 'japan',
    imageUrl: t('japan'),
    arena: Arena.hero,
    translations: [
      { locale: 'en', slug: 'japan', name: 'Japan', description: 'Samurai Blue — technical, disciplined giant-killers.' },
      { locale: 'es', slug: 'japon', name: 'Japón', description: 'Azul Samurai — técnicos, disciplinados y matadores de gigantes.' },
      { locale: 'pt', slug: 'japao', name: 'Japão', description: 'Azul Samurai — técnicos, disciplinados e matadores de gigantes.' },
    ],
  },
  {
    slug: 'jordan',
    imageUrl: t('jordan'),
    arena: Arena.hero,
    translations: [
      { locale: 'en', slug: 'jordan', name: 'Jordan', description: 'Nashe — compact and determined on the Asian stage.' },
      { locale: 'es', slug: 'jordania', name: 'Jordania', description: 'Nashe — compactos y determinados en el escenario asiático.' },
      { locale: 'pt', slug: 'jordania', name: 'Jordânia', description: 'Nashe — compactos e determinados no cenário asiático.' },
    ],
  },
  {
    slug: 'qatar',
    imageUrl: t('qatar'),
    arena: Arena.hero,
    translations: [
      { locale: 'en', slug: 'qatar', name: 'Qatar', description: 'Maroon — the 2022 hosts reborn and chasing redemption.' },
      { locale: 'es', slug: 'catar', name: 'Catar', description: 'Maroon — los anfitriones de 2022 renacidos y buscando redención.' },
      { locale: 'pt', slug: 'catar', name: 'Catar', description: 'Maroon — os anfitriões de 2022 renascidos e buscando redenção.' },
    ],
  },
  {
    slug: 'saudi-arabia',
    imageUrl: t('saudi-arabia'),
    arena: Arena.hero,
    translations: [
      { locale: 'en', slug: 'saudi-arabia', name: 'Saudi Arabia', description: 'Green Falcons — shock result specialists and Middle East pride.' },
      { locale: 'es', slug: 'arabia-saudita', name: 'Arabia Saudita', description: 'Halcones Verdes — especialistas en sorpresas y orgullo del Medio Oriente.' },
      { locale: 'pt', slug: 'arabia-saudita', name: 'Arábia Saudita', description: 'Falcões Verdes — especialistas em surpresas e orgulho do Oriente Médio.' },
    ],
  },
  {
    slug: 'south-korea',
    imageUrl: t('south-korea'),
    arena: Arena.hero,
    translations: [
      { locale: 'en', slug: 'south-korea', name: 'South Korea', description: 'Taeguk Warriors — high energy, high press, and relentless.' },
      { locale: 'es', slug: 'corea-del-sur', name: 'Corea del Sur', description: 'Guerreros del Taegeuk — alta energía, presión alta e incansables.' },
      { locale: 'pt', slug: 'coreia-do-sul', name: 'Coreia do Sul', description: 'Guerreiros Taegeuk — alta energia, pressão intensa e incansáveis.' },
    ],
  },
  {
    slug: 'uzbekistan',
    imageUrl: t('uzbekistan'),
    arena: Arena.hero,
    translations: [
      { locale: 'en', slug: 'uzbekistan', name: 'Uzbekistan', description: "White Wolves — Central Asia's great hope on the world stage." },
      { locale: 'es', slug: 'uzbekistan', name: 'Uzbekistán', description: 'Lobos Blancos — la gran esperanza de Asia Central en el escenario mundial.' },
      { locale: 'pt', slug: 'uzbequistao', name: 'Uzbequistão', description: 'Lobos Brancos — a grande esperança da Ásia Central no palco mundial.' },
    ],
  },

  // OFC (1)
  {
    slug: 'new-zealand',
    imageUrl: t('new-zealand'),
    arena: Arena.hero,
    translations: [
      { locale: 'en', slug: 'new-zealand', name: 'New Zealand', description: "All Whites — Oceania's finest, defying geography to compete globally." },
      { locale: 'es', slug: 'nueva-zelanda', name: 'Nueva Zelanda', description: 'All Whites — lo mejor de Oceanía, desafiando la geografía para competir globalmente.' },
      { locale: 'pt', slug: 'nova-zelandia', name: 'Nova Zelândia', description: 'All Whites — o melhor da Oceania, desafiando a geografia para competir globalmente.' },
    ],
  },
];

// ─── PLAYERS (31: 28 heroes + 3 villains) ────────────────────────────────────

const players: CharacterSeed[] = [
  // ARGENTINA
  {
    slug: 'messi',
    imageUrl: p('messi'),
    arena: Arena.hero,
    translations: [
      { locale: 'en', slug: 'messi', name: 'Lionel Messi', description: "The GOAT. Eight Ballon d'Or. World Cup champion. Enough said." },
      { locale: 'es', slug: 'messi', name: 'Lionel Messi', description: 'El GOAT. Ocho Balones de Oro. Campeón del Mundo. No hay más que decir.' },
      { locale: 'pt', slug: 'messi', name: 'Lionel Messi', description: 'O GOAT. Oito Bolas de Ouro. Campeão Mundial. Nada mais a dizer.' },
    ],
  },
  {
    slug: 'julian-alvarez',
    imageUrl: p('julian-alvarez'),
    arena: Arena.hero,
    translations: [
      { locale: 'en', slug: 'julian-alvarez', name: 'Julián Álvarez', description: 'Clinical, hard-working, and a World Cup winner — the complete striker.' },
      { locale: 'es', slug: 'julian-alvarez', name: 'Julián Álvarez', description: 'Clínico, trabajador y campeón del mundo — el delantero completo.' },
      { locale: 'pt', slug: 'julian-alvarez', name: 'Julián Álvarez', description: 'Clínico, trabalhador e campeão mundial — o atacante completo.' },
    ],
  },
  {
    slug: 'enzo-fernandez',
    imageUrl: p('enzo-fernandez'),
    arena: Arena.hero,
    translations: [
      { locale: 'en', slug: 'enzo-fernandez', name: 'Enzo Fernández', description: "World Cup winner and Argentina's creative midfield force." },
      { locale: 'es', slug: 'enzo-fernandez', name: 'Enzo Fernández', description: 'Campeón del Mundo y fuerza creativa en el mediocampo argentino.' },
      { locale: 'pt', slug: 'enzo-fernandez', name: 'Enzo Fernández', description: 'Campeão Mundial e força criativa no meio-campo da Argentina.' },
    ],
  },
  {
    slug: 'garnacho',
    imageUrl: p('garnacho'),
    arena: Arena.hero,
    translations: [
      { locale: 'en', slug: 'garnacho', name: 'Alejandro Garnacho', description: 'Explosive winger with pace, flair, and a taste for the spectacular.' },
      { locale: 'es', slug: 'garnacho', name: 'Alejandro Garnacho', description: 'Extremo explosivo con velocidad, estilo y gusto por lo espectacular.' },
      { locale: 'pt', slug: 'garnacho', name: 'Alejandro Garnacho', description: 'Ponta explosivo com velocidade, estilo e gosto pelo espetacular.' },
    ],
  },

  // BRAZIL
  {
    slug: 'vinicius-jr',
    imageUrl: p('vinicius-jr'),
    arena: Arena.hero,
    translations: [
      { locale: 'en', slug: 'vinicius-jr', name: 'Vinícius Jr.', description: "Brazil's electric winger — dribbles, dances, and scores at will." },
      { locale: 'es', slug: 'vinicius-jr', name: 'Vinícius Jr.', description: 'El eléctrico extremo brasileño — regatea, baila y marca a voluntad.' },
      { locale: 'pt', slug: 'vinicius-jr', name: 'Vinícius Jr.', description: 'O ponta elétrico do Brasil — dribla, dança e marca à vontade.' },
    ],
  },
  {
    slug: 'endrick',
    imageUrl: p('endrick'),
    arena: Arena.hero,
    translations: [
      { locale: 'en', slug: 'endrick', name: 'Endrick', description: "Brazil's teenage phenomenon — a striker born for the biggest stage." },
      { locale: 'es', slug: 'endrick', name: 'Endrick', description: 'El fenómeno adolescente de Brasil — un delantero nacido para los grandes escenarios.' },
      { locale: 'pt', slug: 'endrick', name: 'Endrick', description: 'O fenômeno adolescente do Brasil — um atacante nascido para os grandes palcos.' },
    ],
  },
  {
    slug: 'raphinha',
    imageUrl: p('raphinha'),
    arena: Arena.hero,
    translations: [
      { locale: 'en', slug: 'raphinha', name: 'Raphinha', description: "Brazil's dazzling winger — direct, creative, and unstoppable in full flight." },
      { locale: 'es', slug: 'raphinha', name: 'Raphinha', description: 'El deslumbrante extremo brasileño — directo, creativo e imparable.' },
      { locale: 'pt', slug: 'raphinha', name: 'Raphinha', description: 'O ponta deslumbrante do Brasil — direto, criativo e imparável.' },
    ],
  },

  // FRANCE
  {
    slug: 'mbappe',
    imageUrl: p('mbappe'),
    arena: Arena.hero,
    translations: [
      { locale: 'en', slug: 'mbappe', name: 'Kylian Mbappé', description: 'The fastest man in football — a generational talent chasing glory.' },
      { locale: 'es', slug: 'mbappe', name: 'Kylian Mbappé', description: 'El hombre más rápido del fútbol — un talento generacional persiguiendo la gloria.' },
      { locale: 'pt', slug: 'mbappe', name: 'Kylian Mbappé', description: 'O homem mais rápido do futebol — um talento geracional perseguindo a glória.' },
    ],
  },
  {
    slug: 'thuram',
    imageUrl: p('thuram'),
    arena: Arena.hero,
    translations: [
      { locale: 'en', slug: 'thuram', name: 'Marcus Thuram', description: "Powerful, explosive — carrying France's attacking hopes up front." },
      { locale: 'es', slug: 'thuram', name: 'Marcus Thuram', description: 'Poderoso, explosivo — llevando las esperanzas ofensivas de Francia.' },
      { locale: 'pt', slug: 'thuram', name: 'Marcus Thuram', description: 'Poderoso, explosivo — carregando as esperanças ofensivas da França.' },
    ],
  },

  // ENGLAND
  {
    slug: 'bellingham',
    imageUrl: p('bellingham'),
    arena: Arena.hero,
    translations: [
      { locale: 'en', slug: 'bellingham', name: 'Jude Bellingham', description: "England's captain and heartbeat — box-to-box brilliance at the highest level." },
      { locale: 'es', slug: 'bellingham', name: 'Jude Bellingham', description: 'El capitán y corazón de Inglaterra — brillantez de área a área al más alto nivel.' },
      { locale: 'pt', slug: 'bellingham', name: 'Jude Bellingham', description: 'O capitão e coração da Inglaterra — brilhantismo de área a área no mais alto nível.' },
    ],
  },
  {
    slug: 'foden',
    imageUrl: p('foden'),
    arena: Arena.hero,
    translations: [
      { locale: 'en', slug: 'foden', name: 'Phil Foden', description: 'The Stockport Iniesta — a creative genius in an England shirt.' },
      { locale: 'es', slug: 'foden', name: 'Phil Foden', description: 'El Iniesta de Stockport — un genio creativo con la camiseta de Inglaterra.' },
      { locale: 'pt', slug: 'foden', name: 'Phil Foden', description: 'O Iniesta de Stockport — um gênio criativo com a camisa da Inglaterra.' },
    ],
  },
  {
    slug: 'saka',
    imageUrl: p('saka'),
    arena: Arena.hero,
    translations: [
      { locale: 'en', slug: 'saka', name: 'Bukayo Saka', description: "England's most reliable threat — consistent, brave, and adored." },
      { locale: 'es', slug: 'saka', name: 'Bukayo Saka', description: 'La amenaza más confiable de Inglaterra — consistente, valiente y adorado.' },
      { locale: 'pt', slug: 'saka', name: 'Bukayo Saka', description: 'A ameaça mais confiável da Inglaterra — consistente, corajoso e adorado.' },
    ],
  },

  // SPAIN
  {
    slug: 'lamine-yamal',
    imageUrl: p('lamine-yamal'),
    arena: Arena.hero,
    translations: [
      { locale: 'en', slug: 'lamine-yamal', name: 'Lamine Yamal', description: "Spain's teenage magician — a generational talent who thrives under pressure." },
      { locale: 'es', slug: 'lamine-yamal', name: 'Lamine Yamal', description: 'El mago adolescente de España — un talento generacional que prospera bajo presión.' },
      { locale: 'pt', slug: 'lamine-yamal', name: 'Lamine Yamal', description: 'O mágico adolescente da Espanha — um talento geracional que prospera sob pressão.' },
    ],
  },
  {
    slug: 'pedri',
    imageUrl: p('pedri'),
    arena: Arena.hero,
    translations: [
      { locale: 'en', slug: 'pedri', name: 'Pedri', description: "Spain's midfield metronome — vision, touch, and footballing intelligence." },
      { locale: 'es', slug: 'pedri', name: 'Pedri', description: 'El metrónomo del mediocampo español — visión, toque e inteligencia futbolística.' },
      { locale: 'pt', slug: 'pedri', name: 'Pedri', description: 'O metrônomo do meio-campo espanhol — visão, toque e inteligência futebolística.' },
    ],
  },
  {
    slug: 'rodri',
    imageUrl: p('rodri'),
    arena: Arena.hero,
    translations: [
      { locale: 'en', slug: 'rodri', name: 'Rodri', description: "Ballon d'Or winner and Spain's defensive anchor — quiet authority on every pitch." },
      { locale: 'es', slug: 'rodri', name: 'Rodri', description: 'Ganador del Balón de Oro y ancla defensiva de España — autoridad silenciosa en cada campo.' },
      { locale: 'pt', slug: 'rodri', name: 'Rodri', description: 'Vencedor da Bola de Ouro e âncora defensiva da Espanha — autoridade silenciosa em campo.' },
    ],
  },

  // GERMANY
  {
    slug: 'wirtz',
    imageUrl: p('wirtz'),
    arena: Arena.hero,
    translations: [
      { locale: 'en', slug: 'wirtz', name: 'Florian Wirtz', description: "Germany's attacking spark — technically brilliant and constantly improving." },
      { locale: 'es', slug: 'wirtz', name: 'Florian Wirtz', description: 'La chispa ofensiva de Alemania — técnicamente brillante y en constante mejoría.' },
      { locale: 'pt', slug: 'wirtz', name: 'Florian Wirtz', description: 'A faísca ofensiva da Alemanha — tecnicamente brilhante e em constante evolução.' },
    ],
  },
  {
    slug: 'musiala',
    imageUrl: p('musiala'),
    arena: Arena.hero,
    translations: [
      { locale: 'en', slug: 'musiala', name: 'Jamal Musiala', description: "Germany's silky creator — nimble, fearless, and impossible to pin down." },
      { locale: 'es', slug: 'musiala', name: 'Jamal Musiala', description: 'El sedoso creador alemán — ágil, valiente e imposible de detener.' },
      { locale: 'pt', slug: 'musiala', name: 'Jamal Musiala', description: 'O criador sedoso da Alemanha — ágil, destemido e impossível de marcar.' },
    ],
  },

  // PORTUGAL
  {
    slug: 'bruno-fernandes',
    imageUrl: p('bruno-fernandes'),
    arena: Arena.hero,
    translations: [
      { locale: 'en', slug: 'bruno-fernandes', name: 'Bruno Fernandes', description: "Portugal's creative engine — long-range goals, assist king, natural leader." },
      { locale: 'es', slug: 'bruno-fernandes', name: 'Bruno Fernandes', description: 'El motor creativo de Portugal — goles de larga distancia, rey de asistencias y líder.' },
      { locale: 'pt', slug: 'bruno-fernandes', name: 'Bruno Fernandes', description: 'O motor criativo de Portugal — gols de longe, rei das assistências e líder natural.' },
    ],
  },
  {
    slug: 'joao-felix',
    imageUrl: p('joao-felix'),
    arena: Arena.hero,
    translations: [
      { locale: 'en', slug: 'joao-felix', name: 'João Félix', description: "Portugal's most gifted creative forward — elegant, instinctive, captivating." },
      { locale: 'es', slug: 'joao-felix', name: 'João Félix', description: 'El delantero creativo más dotado de Portugal — elegante, instintivo y cautivador.' },
      { locale: 'pt', slug: 'joao-felix', name: 'João Félix', description: 'O atacante criativo mais dotado de Portugal — elegante, instintivo e cativante.' },
    ],
  },

  // NETHERLANDS
  {
    slug: 'van-dijk',
    imageUrl: p('van-dijk'),
    arena: Arena.hero,
    translations: [
      { locale: 'en', slug: 'van-dijk', name: 'Virgil van Dijk', description: "The Netherlands' rock at the back — commanding, composed, and a true leader." },
      { locale: 'es', slug: 'van-dijk', name: 'Virgil van Dijk', description: 'El pilar defensivo de los Países Bajos — dominante, sereno y líder verdadero.' },
      { locale: 'pt', slug: 'van-dijk', name: 'Virgil van Dijk', description: 'A rocha da defesa dos Países Baixos — dominante, sereno e verdadeiro líder.' },
    ],
  },
  {
    slug: 'gakpo',
    imageUrl: p('gakpo'),
    arena: Arena.hero,
    translations: [
      { locale: 'en', slug: 'gakpo', name: 'Cody Gakpo', description: "Netherlands' versatile attacker — strong, direct, always a goal threat." },
      { locale: 'es', slug: 'gakpo', name: 'Cody Gakpo', description: 'El versátil atacante holandés — fuerte, directo y siempre una amenaza goleadora.' },
      { locale: 'pt', slug: 'gakpo', name: 'Cody Gakpo', description: 'O atacante versátil dos Países Baixos — forte, direto e sempre uma ameaça de gol.' },
    ],
  },

  // URUGUAY
  {
    slug: 'darwin-nunez',
    imageUrl: p('darwin-nunez'),
    arena: Arena.hero,
    translations: [
      { locale: 'en', slug: 'darwin-nunez', name: 'Darwin Núñez', description: "Uruguay's powerhouse striker — raw pace, strength, and unstoppable energy." },
      { locale: 'es', slug: 'darwin-nunez', name: 'Darwin Núñez', description: 'El delantero poderoso de Uruguay — velocidad bruta, fuerza y energía imparable.' },
      { locale: 'pt', slug: 'darwin-nunez', name: 'Darwin Núñez', description: 'O atacante poderoso do Uruguai — velocidade bruta, força e energia imparável.' },
    ],
  },
  {
    slug: 'valverde',
    imageUrl: p('valverde'),
    arena: Arena.hero,
    translations: [
      { locale: 'en', slug: 'valverde', name: 'Federico Valverde', description: "Uruguay's box-to-box powerhouse — relentless engine and clutch scorer." },
      { locale: 'es', slug: 'valverde', name: 'Federico Valverde', description: 'El motor de área a área de Uruguay — motor incansable y goleador clave.' },
      { locale: 'pt', slug: 'valverde', name: 'Federico Valverde', description: 'O motor de área a área do Uruguai — motor incansável e goleador decisivo.' },
    ],
  },

  // AFRICA
  {
    slug: 'osimhen',
    imageUrl: p('osimhen'),
    arena: Arena.hero,
    translations: [
      { locale: 'en', slug: 'osimhen', name: 'Victor Osimhen', description: "Nigeria's explosive striker — raw power, deadly finishing, Africa's standard-bearer." },
      { locale: 'es', slug: 'osimhen', name: 'Victor Osimhen', description: 'El explosivo delantero nigeriano — poder bruto, remate mortal, referente del fútbol africano.' },
      { locale: 'pt', slug: 'osimhen', name: 'Victor Osimhen', description: 'O atacante explosivo da Nigéria — poder bruto, finalização mortal, referência do futebol africano.' },
    ],
  },
  {
    slug: 'hakimi',
    imageUrl: p('hakimi'),
    arena: Arena.hero,
    translations: [
      { locale: 'en', slug: 'hakimi', name: 'Achraf Hakimi', description: "Morocco's electric wing-back — speed, skill, and a warrior's heart." },
      { locale: 'es', slug: 'hakimi', name: 'Achraf Hakimi', description: 'El eléctrico lateral marroquí — velocidad, habilidad y corazón de guerrero.' },
      { locale: 'pt', slug: 'hakimi', name: 'Achraf Hakimi', description: 'O lateral elétrico de Marrocos — velocidade, habilidade e coração de guerreiro.' },
    ],
  },

  // ASIA
  {
    slug: 'son',
    imageUrl: p('son'),
    arena: Arena.hero,
    translations: [
      { locale: 'en', slug: 'son', name: 'Son Heung-min', description: "South Korea's captain and icon — sportsmanship, pace, and a lethal left foot." },
      { locale: 'es', slug: 'son', name: 'Son Heung-min', description: 'El capitán e ícono de Corea del Sur — deportividad, velocidad y pie izquierdo letal.' },
      { locale: 'pt', slug: 'son', name: 'Son Heung-min', description: 'O capitão e ícone da Coreia do Sul — fair play, velocidade e pé esquerdo letal.' },
    ],
  },
  {
    slug: 'kubo',
    imageUrl: p('kubo'),
    arena: Arena.hero,
    translations: [
      { locale: 'en', slug: 'kubo', name: 'Takefusa Kubo', description: 'Japan\'s dribbling maestro — silky touch and La Liga proven quality.' },
      { locale: 'es', slug: 'kubo', name: 'Takefusa Kubo', description: 'El maestro del regate japonés — toque sedoso y calidad demostrada en La Liga.' },
      { locale: 'pt', slug: 'kubo', name: 'Takefusa Kubo', description: 'O maestro do drible japonês — toque sedoso e qualidade comprovada na La Liga.' },
    ],
  },

  // ── VILLAINS ─────────────────────────────────────────────────────────────
  {
    slug: 'neymar',
    imageUrl: p('neymar'),
    arena: Arena.villain,
    translations: [
      { locale: 'en', slug: 'neymar', name: 'Neymar Jr.', description: "The world's most dramatic footballer — every fall is Oscar-worthy." },
      { locale: 'es', slug: 'neymar', name: 'Neymar Jr.', description: 'El futbolista más dramático del mundo — cada caída merece un Óscar.' },
      { locale: 'pt', slug: 'neymar', name: 'Neymar Jr.', description: 'O jogador mais dramático do mundo — cada queda merece um Oscar.' },
    ],
  },
  {
    slug: 'cristiano-ronaldo',
    imageUrl: p('cristiano-ronaldo'),
    arena: Arena.villain,
    translations: [
      { locale: 'en', slug: 'cristiano-ronaldo', name: 'Cristiano Ronaldo', description: 'The SIUUU guy. Loves goals. Loves mirrors. Loves himself. In that order.' },
      { locale: 'es', slug: 'cristiano-ronaldo', name: 'Cristiano Ronaldo', description: 'El chico del SIUUU. Ama los goles. Ama los espejos. Se ama a sí mismo. En ese orden.' },
      { locale: 'pt', slug: 'cristiano-ronaldo', name: 'Cristiano Ronaldo', description: 'O cara do SIUUU. Ama gols. Ama espelhos. Ama a si mesmo. Nessa ordem.' },
    ],
  },
  {
    slug: 'griezmann',
    imageUrl: p('griezmann'),
    arena: Arena.villain,
    translations: [
      { locale: 'en', slug: 'griezmann', name: 'Antoine Griezmann', description: "Football's most theatrical midfielder — a dive for every occasion." },
      { locale: 'es', slug: 'griezmann', name: 'Antoine Griezmann', description: 'El centrocampista más teatral del fútbol — una simulación para cada ocasión.' },
      { locale: 'pt', slug: 'griezmann', name: 'Antoine Griezmann', description: 'O meia mais teatral do futebol — uma simulação para cada ocasião.' },
    ],
  },
];

// ─── UPSERT LOGIC ─────────────────────────────────────────────────────────────

async function upsertCharacter(data: CharacterSeed): Promise<void> {
  const { translations, ...charData } = data;

  const character = await prisma.character.upsert({
    where: { slug: charData.slug },
    update: { imageUrl: charData.imageUrl, arena: charData.arena },
    create: {
      ...charData,
      translations: { create: translations },
    },
  });

  for (const t of translations) {
    await prisma.characterTranslation.upsert({
      where: {
        characterId_locale: { characterId: character.id, locale: t.locale },
      },
      update: { slug: t.slug, name: t.name, description: t.description },
      create: { ...t, characterId: character.id },
    });
  }
}

async function main(): Promise<void> {
  // Remove teams that did not qualify for WC 2026
  const removedTeams = [
    'venezuela', 'chile', 'italy', 'denmark', 'serbia',
    'poland', 'costa-rica', 'honduras', 'nigeria', 'cameroon', 'indonesia',
  ];
  const removed = await prisma.character.deleteMany({ where: { slug: { in: removedTeams } } });
  if (removed.count > 0) console.log(`Removed ${removed.count} non-qualified teams.`);

  const all = [...teams, ...players];
  let count = 0;

  console.log(`Seeding ${teams.length} teams + ${players.length} players...`);

  for (const character of all) {
    await upsertCharacter(character);
    count++;
    process.stdout.write(`\r  ${count}/${all.length}`);
  }

  const heroCount = all.filter((c) => c.arena === Arena.hero).length;
  const villainCount = all.filter((c) => c.arena === Arena.villain).length;
  console.log(`\nDone. ${heroCount} heroes + ${villainCount} villains.`);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
