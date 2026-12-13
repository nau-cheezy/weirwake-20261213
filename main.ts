// Weirwake — deterministic entry packager (Node 22+, standard library only).
//
// The playable game is the single self-contained page in game/index.html:
// an 11x6 turn-based tactics board where two five-unit salvage companies
// fight over Silt Gate. It makes no network requests and needs no build.
//
// This entrypoint assembles what a judge needs into MAKEFUN_OUTPUT_DIR
// (default /output): a copy of game/, the contact-sheet screenshots, and
// dossier.json built by the vendored make.fun library in vendor/. The
// dossier describes the game, its source outline and the screenshot
// states (?seed=7&state=attack|move|win|deploy) so the entry can be
// graded from the bundle alone. Nothing here reads outside this
// repository, touches the network, or depends on the clock: running it
// twice produces byte-identical output.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const root = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Scorer caps: at most four screenshots of 256 KiB each, a bounded game
// tree, and a text budget that shapes the dossier bytes.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

mkdirSync(outDir, { recursive: true });
cpSync(join(root, 'game'), join(outDir, 'game'), { recursive: true });
if (existsSync(join(root, 'screenshots'))) {
  mkdirSync(join(outDir, 'screenshots'), { recursive: true });
  cpSync(join(root, 'screenshots'), join(outDir, 'screenshots'), { recursive: true });
}

try {
  const dossier = buildDossier(outDir, caps);
  writeFileSync(join(outDir, 'dossier.json'), dossier);
  console.log('Weirwake: dossier.json written (' + dossier.length + ' bytes).');
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error('Weirwake: dossier refused: ' + err.message);
  process.exitCode = 1;
}
