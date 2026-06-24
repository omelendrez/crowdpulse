/**
 * Downloads player photos from Wikipedia and saves them to
 * apps/web/public/images/players/{slug}.jpg
 *
 * Uses the REST summary API (/api/rest_v1/page/summary/{title}) which
 * returns originalimage — the primary infobox portrait, not an
 * algorithmically chosen thumbnail.
 *
 * Usage:
 *   node scripts/download-player-photos.mjs
 *
 * Options:
 *   ONLY=messi,mbappe   — re-download specific slugs only
 *
 * No API key needed. Wikimedia requires a User-Agent header.
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, '..');
const OUT_DIR = path.join(ROOT, 'apps/web/public/images/players');

const ONLY = process.env.ONLY ? new Set(process.env.ONLY.split(',').map(s => s.trim())) : null;

const HEADERS = {
  'User-Agent': 'CrowdPulse/1.0 (contact: melendrez.dev@gmail.com)',
  'Accept': 'application/json',
};

// slug → Wikipedia article title
const PLAYERS = [
  // Argentina
  { slug: 'messi',           title: 'Lionel Messi' },
  { slug: 'julian-alvarez',  title: 'Julián Álvarez' },
  { slug: 'enzo-fernandez',  title: 'Enzo Fernández' },
  { slug: 'garnacho',        title: 'Alejandro Garnacho' },
  // Brazil
  { slug: 'vinicius-jr',     title: 'Vinícius Júnior' },
  { slug: 'endrick',         title: 'Endrick' },
  { slug: 'raphinha',        title: 'Raphinha' },
  // France
  { slug: 'mbappe',          title: 'Kylian Mbappé' },
  { slug: 'thuram',          title: 'Marcus Thuram' },
  // England
  { slug: 'bellingham',      title: 'Jude Bellingham' },
  { slug: 'foden',           title: 'Phil Foden' },
  { slug: 'saka',            title: 'Bukayo Saka' },
  // Spain
  { slug: 'lamine-yamal',    title: 'Lamine Yamal' },
  { slug: 'pedri',           title: 'Pedri' },
  { slug: 'rodri',           title: 'Rodri' },
  // Germany
  { slug: 'wirtz',           title: 'Florian Wirtz' },
  { slug: 'musiala',         title: 'Jamal Musiala' },
  // Portugal
  { slug: 'bruno-fernandes', title: 'Bruno Fernandes' },
  { slug: 'joao-felix',      title: 'João Félix' },
  // Netherlands
  { slug: 'van-dijk',        title: 'Virgil van Dijk' },
  { slug: 'gakpo',           title: 'Cody Gakpo' },
  // Uruguay
  { slug: 'darwin-nunez',    title: 'Darwin Núñez' },
  { slug: 'valverde',        title: 'Federico Valverde' },
  // Africa
  { slug: 'osimhen',         title: 'Victor Osimhen' },
  { slug: 'hakimi',          title: 'Achraf Hakimi' },
  // Asia
  { slug: 'son',             title: 'Son Heung-min' },
  { slug: 'kubo',            title: 'Takefusa Kubo' },
  // Villains
  { slug: 'neymar',          title: 'Neymar' },
  { slug: 'cristiano-ronaldo', title: 'Cristiano Ronaldo' },
  { slug: 'griezmann',       title: 'Antoine Griezmann' },
];

async function getImageUrl(title) {
  const url = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`;
  const res = await fetch(url, { headers: HEADERS });
  if (!res.ok) throw new Error(`Wikipedia REST API ${res.status}`);
  const data = await res.json();
  // originalimage is the full-resolution infobox lead photo
  return data.originalimage?.source ?? data.thumbnail?.source ?? null;
}

async function downloadOne(slug, title) {
  const outFile = path.join(OUT_DIR, `${slug}.jpg`);

  if (!ONLY && fs.existsSync(outFile)) {
    process.stdout.write(`skip\n`);
    return;
  }

  const imageUrl = await getImageUrl(title);
  if (!imageUrl) {
    process.stdout.write(`no image on Wikipedia\n`);
    return;
  }

  const res = await fetch(imageUrl, { headers: HEADERS });
  if (!res.ok) throw new Error(`Download failed ${res.status}`);

  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.writeFileSync(outFile, Buffer.from(await res.arrayBuffer()));
  process.stdout.write(`done\n`);
}

async function main() {
  const queue = ONLY ? PLAYERS.filter(p => ONLY.has(p.slug)) : PLAYERS;
  console.log(`Downloading ${queue.length} player photos from Wikipedia (original resolution)...\n`);

  for (const { slug, title } of queue) {
    process.stdout.write(`  ${slug} (${title})... `);
    try {
      await downloadOne(slug, title);
    } catch (err) {
      process.stdout.write(`ERROR: ${err.message}\n`);
    }
    await new Promise(r => setTimeout(r, 300)); // be polite to Wikipedia
  }

  console.log('\nDone! Player photos saved to apps/web/public/images/players/');
}

main().catch(console.error);
