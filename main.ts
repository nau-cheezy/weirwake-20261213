// Weirwake — entry packager (Node 22, standard library only).
//
// The game is the static site in game/ (one self-contained index.html,
// no network requests). This program hands it in: it copies game/ and
// screenshots/ from beside this file into the output directory and writes
// dossier.json there with the vendored make.fun library, so the judge gets
// the game, the screenshots and a source outline in one deterministic bundle.
//
// Local check (outside the grader):
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Running it twice produces byte-identical output.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Caps the scorer applies: at most 4 screenshots of 256 KiB each, a bounded
// game/ tree, and a text budget that shapes the dossier bytes.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

mkdirSync(outputDir, { recursive: true });
cpSync(join(here, 'game'), join(outputDir, 'game'), { recursive: true });
mkdirSync(join(outputDir, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(outputDir, 'screenshots'), { recursive: true });
}

try {
  const dossier = buildDossier(outputDir, caps);
  writeFileSync(join(outputDir, 'dossier.json'), dossier);
  console.log('Weirwake: dossier.json written (' + dossier.length + ' bytes).');
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error('Weirwake: buildDossier refused this entry: ' + err.message);
  process.exitCode = 1;
}
