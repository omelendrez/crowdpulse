/**
 * Generates cartoon avatar images for all 78 CrowdPulse characters using DALL-E 3.
 * Saves PNG files to apps/web/public/images/{teams,players}/{slug}.png
 *
 * Usage:
 *   OPENAI_API_KEY=sk-... node scripts/generate-images.mjs
 *
 * Options (env vars):
 *   QUALITY=high        — high quality ($0.167/img vs $0.042 medium vs $0.011 low)
 *   DELAY_MS=13000      — ms between requests (default 13000 = ~4.6/min, safe for Tier 1)
 *   ONLY=messi,mbappe   — comma-separated slugs to regenerate specific characters
 *
 * Cost estimate:
 *   Standard: 78 × $0.04 = ~$3.12
 *   HD:       78 × $0.08 = ~$6.24
 */

import OpenAI from 'openai';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, '..');

const QUALITY = process.env.QUALITY === 'high' ? 'high' : process.env.QUALITY === 'low' ? 'low' : 'medium';
const DELAY_MS = parseInt(process.env.DELAY_MS ?? '13000', 10);
const ONLY = process.env.ONLY ? new Set(process.env.ONLY.split(',').map(s => s.trim())) : null;

const STYLE =
  'Bold cartoon caricature illustration. Thick black outlines. Vibrant saturated comic book colors. ' +
  'Clean white background. Absolutely no text, letters, numbers, or words anywhere in the image. ' +
  'Square portrait format. Fun, playful, and satirical digital art.';

// ─── CHARACTER PROMPTS ───────────────────────────────────────────────────────

const characters = [
  // ── NATIONAL TEAMS ──────────────────────────────────────────────────────────

  // CONMEBOL
  { slug: 'argentina', type: 'teams', prompt: `Cartoon mascot for Argentina's national football team. A swaggering gaucho character in light blue and white vertical striped football jersey, wide-brimmed leather hat, holding a golden World Cup trophy high, champion's grin. ${STYLE}` },
  { slug: 'brazil', type: 'teams', prompt: `Cartoon mascot for Brazil's national football team. A joyful energetic footballer in bright yellow jersey with green trim, massive grin, goal celebration pose, five gold stars on chest for five World Cup titles, tropical colors. ${STYLE}` },
  { slug: 'colombia', type: 'teams', prompt: `Cartoon mascot for Colombia's national football team. An energetic attacker in yellow Colombia jersey with red and blue trim, explosive attacking pose, fist pump celebration, vibrant South American energy. ${STYLE}` },
  { slug: 'uruguay', type: 'teams', prompt: `Cartoon mascot for Uruguay's national football team. A compact, battle-hardened warrior in light blue jersey, clenched fists, two tiny World Cup trophies at belt, fierce determination in eyes. ${STYLE}` },
  { slug: 'ecuador', type: 'teams', prompt: `Cartoon mascot for Ecuador's national football team. A youthful energetic footballer in yellow Ecuador jersey, leaping celebration, underdog surprise expression, mountain peak backdrop. ${STYLE}` },
  { slug: 'paraguay', type: 'teams', prompt: `Cartoon mascot for Paraguay's national football team. A gritty defensive warrior footballer in red-white-blue striped Paraguay jersey, battle-hardened expression, defensive wall pose, South American tenacity. ${STYLE}` },

  // UEFA
  { slug: 'france', type: 'teams', prompt: `Cartoon mascot for France's national football team. An elegant rooster character in deep blue France jersey with gold rooster badge, cool confident swagger pose, beret at angle. ${STYLE}` },
  { slug: 'england', type: 'teams', prompt: `Cartoon mascot for England's national football team. A bulldog-spirited footballer in white England jersey with three lions badge, determined stiff upper lip, holding a tea cup triumphantly. ${STYLE}` },
  { slug: 'spain', type: 'teams', prompt: `Cartoon mascot for Spain's national football team. A flamboyant footballer in red Spain jersey doing a tiki-taka flamenco dribble pose, Ballon d'Or trophies floating around. ${STYLE}` },
  { slug: 'germany', type: 'teams', prompt: `Cartoon mascot for Germany's national football team. A precision-engineered robot-style footballer in white Germany jersey with black eagle, four fingers raised for World Cup wins, mechanical efficiency pose. ${STYLE}` },
  { slug: 'portugal', type: 'teams', prompt: `Cartoon mascot for Portugal's national football team. A young hungry footballer in green and red Portugal jersey, rising next generation energy, determination in eyes, castle silhouette behind. ${STYLE}` },
  { slug: 'netherlands', type: 'teams', prompt: `Cartoon mascot for the Netherlands national football team. A fluid fluid-motion footballer in bright orange jersey, total football pose with body in full flowing movement, tulips swirling around. ${STYLE}` },
  { slug: 'bosnia-herzegovina', type: 'teams', prompt: `Cartoon mascot for Bosnia and Herzegovina's national football team. A fierce dragon-knight footballer in blue jersey with yellow fleur-de-lis, first World Cup appearance excitement, medieval warrior pride. ${STYLE}` },
  { slug: 'croatia', type: 'teams', prompt: `Cartoon mascot for Croatia's national football team. A fiery warrior footballer in red and white checkerboard jersey, underdog battle spirit, fist raised, Adriatic sea behind. ${STYLE}` },
  { slug: 'belgium', type: 'teams', prompt: `Cartoon mascot for Belgium's national football team. A veteran Red Devils footballer in red Belgium jersey, devil horns and tail, battle-scarred tournament-hardened look, clinical expression. ${STYLE}` },
  { slug: 'switzerland', type: 'teams', prompt: `Cartoon mascot for Switzerland's national football team. A neutral-but-deadly footballer in red Switzerland jersey with white cross, giant slayer pose, Alps snowy peaks behind. ${STYLE}` },
  { slug: 'norway', type: 'teams', prompt: `Cartoon mascot for Norway's national football team. A Viking warrior-footballer in red Norway jersey, longship behind, towering striker energy, Norse mythology strength aura, World Cup debut excitement. ${STYLE}` },
  { slug: 'austria', type: 'teams', prompt: `Cartoon mascot for Austria's national football team. An underdog punching-above-weight footballer in red Austria jersey, scrappy determined grin, boxing gloves with a football, Alpine mountains behind. ${STYLE}` },
  { slug: 'turkey', type: 'teams', prompt: `Cartoon mascot for Turkey's national football team. A passionate flamboyant footballer in red Turkey jersey with crescent and star, theatrical flair pose, Bosphorus bridge silhouette behind. ${STYLE}` },
  { slug: 'scotland', type: 'teams', prompt: `Cartoon mascot for Scotland's national football team. A tartan-clad warrior footballer in dark blue Scotland jersey, thistle badge, bagpipes crossed with football boots, passionate Highland fighting spirit. ${STYLE}` },
  { slug: 'sweden', type: 'teams', prompt: `Cartoon mascot for Sweden's national football team. A tall Scandinavian footballer in yellow Sweden jersey with three crowns badge, precision technical pose, Viking heritage meets modern football. ${STYLE}` },
  { slug: 'czech-republic', type: 'teams', prompt: `Cartoon mascot for the Czech Republic national football team. An organized disciplined footballer in red Czech jersey with lion badge, tactical formation marker in hand, quietly dangerous smirk. ${STYLE}` },

  // CONCACAF
  { slug: 'usa', type: 'teams', prompt: `Cartoon mascot for the USA national football team. An athletic all-American footballer in navy blue and red USA jersey with stars, home field advantage pose, skyscraper skyline behind, rising star energy. ${STYLE}` },
  { slug: 'canada', type: 'teams', prompt: `Cartoon mascot for Canada's national football team. A rising star footballer in red Canada jersey with maple leaf, ice hockey toughness meets football grace, home tournament pride energy. ${STYLE}` },
  { slug: 'mexico', type: 'teams', prompt: `Cartoon mascot for Mexico's national football team. A passionate El Tri footballer in green Mexico jersey with eagle emblem, mariachi sombrero accent, passionate fan roar pose. ${STYLE}` },
  { slug: 'curacao', type: 'teams', prompt: `Cartoon mascot for Curaçao's national football team. A proud Caribbean island footballer in blue-yellow jersey, tropical sea behind, historic World Cup debut energy, island pride fist pump. ${STYLE}` },
  { slug: 'haiti', type: 'teams', prompt: `Cartoon mascot for Haiti's national football team. A Les Grenadiers Caribbean warrior footballer in blue-red Haiti jersey, resilient fighter spirit, palm tree and mountain backdrop, returning to world stage. ${STYLE}` },
  { slug: 'panama', type: 'teams', prompt: `Cartoon mascot for Panama's national football team. A combative Los Canaleros footballer in red Panama jersey, Panama hat accent, fighting punchy stance, Panama Canal ship behind. ${STYLE}` },
  // CAF
  { slug: 'morocco', type: 'teams', prompt: `Cartoon mascot for Morocco's national football team. A heroic Atlas Lion footballer in red Morocco jersey, lion mane, 2022 semifinal giant slayer pose, North African geometric patterns around. ${STYLE}` },
  { slug: 'senegal', type: 'teams', prompt: `Cartoon mascot for Senegal's national football team. A dynamic Lions of Teranga footballer in white and green Senegal jersey, lion energy, explosive attacking pose, African drumbeats around. ${STYLE}` },
  { slug: 'cabo-verde', type: 'teams', prompt: `Cartoon mascot for Cabo Verde's national football team. A Blue Sharks footballer in blue-white jersey, Atlantic island energy, shark fin badge, debut World Cup excitement, ocean waves backdrop. ${STYLE}` },
  { slug: 'congo-dr', type: 'teams', prompt: `Cartoon mascot for Congo DR's national football team. A Leopards footballer in blue-yellow-red Congo DR jersey, leopard spots pattern, powerful Central African roar pose, returning giant energy. ${STYLE}` },
  { slug: 'egypt', type: 'teams', prompt: `Cartoon mascot for Egypt's national football team. A Pharaoh-style footballer in red Egypt jersey, pharaoh crown, pyramid backdrop, Africa's most decorated football nation energy. ${STYLE}` },
  { slug: 'algeria', type: 'teams', prompt: `Cartoon mascot for Algeria's national football team. A cunning Desert Fox footballer in white Algeria jersey with green crescent, fox ears, constantly-underestimated smirk, desert dunes behind. ${STYLE}` },
  { slug: 'tunisia', type: 'teams', prompt: `Cartoon mascot for Tunisia's national football team. An Eagles of Carthage footballer in red Tunisia jersey, Carthage eagle wings, proud North African warrior pose. ${STYLE}` },
  { slug: 'ivory-coast', type: 'teams', prompt: `Cartoon mascot for Ivory Coast's national football team. A powerful Elephants footballer in orange Ivory Coast jersey, elephant tusks accent, West African powerhouse dominant stance. ${STYLE}` },
  { slug: 'ghana', type: 'teams', prompt: `Cartoon mascot for Ghana's national football team. A Black Stars footballer in white Ghana jersey with black star badge, West African pride, iconic giant-killer history, star glowing on chest. ${STYLE}` },
  { slug: 'south-africa', type: 'teams', prompt: `Cartoon mascot for South Africa's national football team. A Bafana Bafana footballer in yellow and green South Africa jersey, 2010 host nation pride, vuvuzela in one hand, ball at feet. ${STYLE}` },

  // AFC
  { slug: 'japan', type: 'teams', prompt: `Cartoon mascot for Japan's national football team. A Samurai Blue warrior-footballer in blue Japan jersey, samurai sword replaced with football, cherry blossoms, disciplined giant-killer pose. ${STYLE}` },
  { slug: 'south-korea', type: 'teams', prompt: `Cartoon mascot for South Korea's national football team. A high-energy Taeguk Warriors footballer in red South Korea jersey, taeguk symbol on chest, intense pressing machine pose, relentless expression. ${STYLE}` },
  { slug: 'saudi-arabia', type: 'teams', prompt: `Cartoon mascot for Saudi Arabia's national football team. A Green Falcons footballer in green Saudi Arabia jersey, falcon wings spread, shock result specialist pose, desert landscape behind. ${STYLE}` },
  { slug: 'australia', type: 'teams', prompt: `Cartoon mascot for Australia's national football team. A fearless Socceroos footballer in green and gold Australia jersey, kangaroo sidekick mascot, never-say-die attitude, outback behind. ${STYLE}` },
  { slug: 'iran', type: 'teams', prompt: `Cartoon mascot for Iran's national football team. A veteran Team Melli footballer in white Iran jersey, Persian warrior energy, tournament-experienced proud stance, Asia's World Cup veterans. ${STYLE}` },
  { slug: 'qatar', type: 'teams', prompt: `Cartoon mascot for Qatar's national football team. A redemption-seeking Maroon footballer in dark red Qatar jersey, falcon companion, desert stadium glowing behind, rising from 2022 host to competitor. ${STYLE}` },
  { slug: 'jordan', type: 'teams', prompt: `Cartoon mascot for Jordan's national football team. A compact determined Nashe footballer in red Jordan jersey, Middle Eastern warrior pose, Petra carved rock behind, Asian stage ambition. ${STYLE}` },
  { slug: 'iraq', type: 'teams', prompt: `Cartoon mascot for Iraq's national football team. A Lions of Mesopotamia footballer in white-green Iraq jersey, Mesopotamian warrior pose, historic return to World Cup stage, ancient ziggurat backdrop. ${STYLE}` },
  { slug: 'uzbekistan', type: 'teams', prompt: `Cartoon mascot for Uzbekistan's national football team. A White Wolves footballer in white Uzbekistan jersey with blue accents, wolf spirit, Central Asian rising star energy, Silk Road backdrop. ${STYLE}` },

  // OFC
  { slug: 'new-zealand', type: 'teams', prompt: `Cartoon mascot for New Zealand's national football team. An All Whites footballer in white New Zealand jersey with silver fern, rugby-tough meets football finesse, defying geography underdog energy. ${STYLE}` },

  // Playoff
  // ── PLAYERS ─────────────────────────────────────────────────────────────────

  // Argentina
  { slug: 'messi', type: 'players', prompt: `Cartoon caricature portrait of a legendary Argentine footballer in light blue and white striped jersey with number 10. Joyful celebration pose, golden trophy in hand, football at feet, champion star energy. ${STYLE}` },
  { slug: 'julian-alvarez', type: 'players', prompt: `Cartoon caricature of a compact bulldog-determined striker in light blue and white striped jersey. Hard-working serious face, powerful charging stance, World Cup winner badge on chest, goals exploding from boot. Complete striker energy. ${STYLE}` },
  { slug: 'enzo-fernandez', type: 'players', prompt: `Cartoon caricature of a young curly-haired creative midfielder in light blue and white striped jersey. Vision radar beam from eyes, perfect passing laser from fingertips, World Cup gold medal, midfield general aura. ${STYLE}` },
  { slug: 'garnacho', type: 'players', prompt: `Cartoon caricature of an explosive teenage winger in red Manchester jersey. Wild energy, spectacular overhead bicycle kick mid-air, speed explosion blur trails, flair and showmanship bursting from every pixel. ${STYLE}` },

  // Brazil
  { slug: 'vinicius-jr', type: 'players', prompt: `Cartoon caricature of a Brazilian electric winger in yellow jersey. Massive infectious smile, defender left spinning like a top, samba dance celebration mid-dribble, lightning bolt speed trails, joy and chaos combined. ${STYLE}` },
  { slug: 'endrick', type: 'players', prompt: `Cartoon caricature of a teenage Brazilian prodigy striker in yellow jersey. Baby face with giant determination, oversized football boots, rocket-powered shot, young phenom rising star crown, future legend aura. ${STYLE}` },
  { slug: 'raphinha', type: 'players', prompt: `Cartoon caricature of a dazzling Brazilian winger in yellow jersey. Direct unstoppable arrow pose, step-overs leaving defenders as spinning dizzy spirals, creative chaos energy, Barcelona forward flair. ${STYLE}` },

  // France
  { slug: 'mbappe', type: 'players', prompt: `Cartoon caricature of the world's fastest footballer in deep blue France jersey. Lightning bolt legs, turbo rockets on boots, speed so extreme the background blurs, defenders left as dust clouds, generational talent halo. ${STYLE}` },
  { slug: 'thuram', type: 'players', prompt: `Cartoon caricature of a powerful muscular French striker in deep blue jersey. Bull-charging unstoppable force, explosive goal celebration, powerhouse physical presence, France's attacking battering ram. ${STYLE}` },

  // England
  { slug: 'bellingham', type: 'players', prompt: `Cartoon caricature of an English box-to-box midfielder in white jersey, captain armband glowing. Heartbeat pulse emanating from chest, covering every blade of grass, box-to-box brilliance, young captain leader energy. ${STYLE}` },
  { slug: 'foden', type: 'players', prompt: `Cartoon caricature of a nimble creative English midfielder in white jersey. Butterfly-light movements, Stockport genius halo, vision passes threading needle, iniesta-style brain with english bulldog heart. ${STYLE}` },
  { slug: 'saka', type: 'players', prompt: `Cartoon caricature of a consistent reliable English winger in white jersey. Arsenal and England reliable arrow pose, brave lion heart badge, fan favorite glow, consistent goal threat energy. ${STYLE}` },

  // Spain
  { slug: 'lamine-yamal', type: 'players', prompt: `Cartoon caricature of an impossibly young teenage Spanish magician in red jersey. Baby face with superstar sparkles, Euro 2024 trophy in tiny hands, magical dribble rainbow trail, teenage phenomenon glowing aura. ${STYLE}` },
  { slug: 'pedri', type: 'players', prompt: `Cartoon caricature of a precise Spanish metronome midfielder in red jersey. Compass rose vision from eyes, perfect passing pendulum motion, Barcelona DNA helix, calm eye of storm energy. ${STYLE}` },
  { slug: 'rodri', type: 'players', prompt: `Cartoon caricature of a Spanish defensive anchor midfielder in red jersey. Ballon d'Or trophy, rock-solid defensive wall behind him, chess grandmaster pose, quiet authority radiating, Spain's unbreakable foundation. ${STYLE}` },

  // Germany
  { slug: 'wirtz', type: 'players', prompt: `Cartoon caricature of a technically brilliant young German attacking midfielder in white jersey. Electricity sparks from fingertips, upward arrow of constant improvement, Bundesliga spark plug energy, creative genius at work. ${STYLE}` },
  { slug: 'musiala', type: 'players', prompt: `Cartoon caricature of a silky German creative midfielder in white jersey. Smooth pirouette leaving defenders frozen, nimble ghost impossible-to-catch movement, fluid water-like dribbling, Germany's most ungardeable player. ${STYLE}` },

  // Portugal
  { slug: 'bruno-fernandes', type: 'players', prompt: `Cartoon caricature of a creative Portuguese attacking midfielder in green and red jersey. Long-range laser cannon shot exploding from boot, golden assist gloves, captain leader pointing, engine room powering entire team. ${STYLE}` },
  { slug: 'joao-felix', type: 'players', prompt: `Cartoon caricature of an elegant artistic Portuguese forward in green and red jersey. Balletic mid-air flick, flowing silk movement trails, creative flair brushstrokes around him, gifted artist on the pitch. ${STYLE}` },

  // Netherlands
  { slug: 'van-dijk', type: 'players', prompt: `Cartoon caricature of a towering Dutch defender in orange jersey. Skyscraper tall, commanding colossus blocking every shot, captain armband, headers winning with ease, opponents bouncing off him. ${STYLE}` },
  { slug: 'gakpo', type: 'players', prompt: `Cartoon caricature of a versatile Dutch attacker in orange jersey. Swiss army knife footballer, direct powerful runs, goal threat from multiple positions, Dutch orange energy, always dangerous. ${STYLE}` },

  // Uruguay
  { slug: 'darwin-nunez', type: 'players', prompt: `Cartoon caricature of a Uruguayan powerhouse striker in light blue jersey. Raw bull-like unstoppable charging energy, lightning pace leaving crater footprints, muscles bulging, pure force goal machine. ${STYLE}` },
  { slug: 'valverde', type: 'players', prompt: `Cartoon caricature of a Uruguayan box-to-box midfielder in light blue jersey. Relentless perpetual motion engine spinning, clutch hero medal, covering entire pitch simultaneously, Valverde-motor running at max RPM. ${STYLE}` },

  // Africa
  { slug: 'osimhen', type: 'players', prompt: `Cartoon caricature of a Nigerian explosive striker in green jersey. Rocket-launch powerful sprint, target bullseye on goal, Africa's standard bearer flag, raw explosive power bursting, deadly finishing laser. ${STYLE}` },
  { slug: 'hakimi', type: 'players', prompt: `Cartoon caricature of a Moroccan electric wing-back in red jersey. Turbo overlap lightning bolt, warrior heart shield on chest, Morocco flag cape, fastest defender alive speed blur. ${STYLE}` },

  // Asia
  { slug: 'son', type: 'players', prompt: `Cartoon caricature of a South Korean captain and icon in red jersey. Brilliant left foot with golden boot, sportsmanship medal glowing, captain armband star, Asia's pride and joy, effortless grace. ${STYLE}` },
  { slug: 'kubo', type: 'players', prompt: `Cartoon caricature of a Japanese dribbling maestro in blue jersey. Silky magic-wand dribble leaving defenders confused, La Liga proven quality badge, nimble quick feet blur, Japan's most skillful export. ${STYLE}` },

  // ── VILLAINS ──────────────────────────────────────────────────────────────

  { slug: 'neymar', type: 'players', prompt: `Funny cartoon caricature villain portrait of a Brazilian footballer in yellow jersey. Extremely theatrical mid-air tumble with over-the-top dramatic expression, golden award trophy floating nearby, Hollywood spotlight, exaggerated comedy acting pose, cartoon tears. Satirical villain card style. ${STYLE}` },
  { slug: 'cristiano-ronaldo', type: 'players', prompt: `Funny cartoon caricature villain portrait of a muscular footballer in red jersey. Flexing biceps while admiring himself in a giant vanity mirror, five trophies lined up, jumping celebration pose, oversized confidence aura. Satirical villain card style. ${STYLE}` },
  { slug: 'griezmann', type: 'players', prompt: `Funny cartoon caricature villain portrait of a French footballer in blue jersey. Theatrical comedy acting pose with exaggerated facial expression, stage curtains framing him, director clapperboard prop, golden award trophy, funny dance move. Satirical villain card style. ${STYLE}` },
];

// ─── GENERATION ────────────────────────────────────────────────────────────

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

async function delay(ms) {
  return new Promise(r => setTimeout(r, ms));
}

async function generateOne(slug, type, prompt, retries = 2) {
  const outDir = path.join(ROOT, 'apps/web/public/images', type);
  const outFile = path.join(outDir, `${slug}.png`);

  if (!ONLY && fs.existsSync(outFile)) {
    process.stdout.write(`skip\n`);
    return;
  }

  fs.mkdirSync(outDir, { recursive: true });

  for (let attempt = 1; attempt <= retries + 1; attempt++) {
    try {
      const response = await client.images.generate({
        model: 'gpt-image-1',
        prompt,
        n: 1,
        size: '1024x1024',
        quality: QUALITY,
      });

      const b64 = response.data[0].b64_json;
      fs.writeFileSync(outFile, Buffer.from(b64, 'base64'));
      process.stdout.write(`done\n`);
      return;
    } catch (err) {
      if (attempt <= retries) {
        process.stdout.write(`error (${err.message}) — retrying in 30s... `);
        await delay(30000);
      } else {
        process.stdout.write(`FAILED: ${err.message}\n`);
      }
    }
  }
}

async function main() {
  if (!process.env.OPENAI_API_KEY) {
    console.error('Error: OPENAI_API_KEY env var is required.');
    process.exit(1);
  }

  const queue = ONLY
    ? characters.filter(c => ONLY.has(c.slug))
    : characters;

  const costPerImage = QUALITY === 'high' ? 0.167 : QUALITY === 'low' ? 0.011 : 0.042;
  const estimatedCost = (queue.length * costPerImage).toFixed(2);
  const estimatedMinutes = Math.ceil((queue.length * DELAY_MS) / 60000);

  console.log(`CrowdPulse — DALL-E 3 image generation`);
  console.log(`Quality: ${QUALITY} | Characters: ${queue.length} | Est. cost: $${estimatedCost} | Est. time: ~${estimatedMinutes} min\n`);

  for (let i = 0; i < queue.length; i++) {
    const { slug, type, prompt } = queue[i];
    process.stdout.write(`[${i + 1}/${queue.length}] ${type}/${slug}... `);
    await generateOne(slug, type, prompt);

    if (i < queue.length - 1) {
      await delay(DELAY_MS);
    }
  }

  console.log(`\nAll done! Images saved to apps/web/public/images/`);
  console.log(`Next: run 'npm run db:seed' to update imageUrls in the database (.png extension).`);
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
