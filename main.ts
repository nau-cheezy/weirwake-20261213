// Weirwake — entry packager and self-check (Node 22+, standard library).
//
// The game itself is one self-contained page, game/index.html. Open it
// in a desktop browser and it plays offline: no build step, no network
// requests, no external fonts, images or libraries. Two salvage
// companies of five units each fight over Silt Gate, the one crossing
// on an 11x6 floodplain board. Hold the gate at the end of two of your
// own turns in a row, or rout the other company.
//
// This entrypoint does three things, in order:
//   1. It verifies the shipped files: the game page exists, carries the
//      expected title and screenshot states, and references nothing
//      outside itself; every screenshot is present and small enough.
//   2. It copies game/ and screenshots/ into the output directory
//      (MAKEFUN_OUTPUT_DIR, default /output).
//   3. It builds dossier.json with the vendored make.fun library, so a
//      judge can grade the entry from the bundle alone, and writes a
//      small manifest.json beside it describing the battle, the units,
//      the terrain and the screenshot states.
//
// Nothing here reads outside this repository, touches the network, or
// depends on the clock or on randomness: run it twice and the output
// is byte-identical.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const root = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The five roles both companies field. Numbers mirror the game page:
// hit points, movement points, attack range and power, in that order.
const UNITS = [
  { name: 'Hookwarden', role: 'Guard', hp: 13, move: 3, range: 1, power: 5 },
  { name: 'Threadbow', role: 'Ranged', hp: 9, move: 3, range: 3, power: 4 },
  { name: 'Skimmer', role: 'Flanker', hp: 10, move: 5, range: 1, power: 4 },
  { name: 'Sapmender', role: 'Medic', hp: 9, move: 3, range: 2, power: 3 },
  { name: 'Lockback', role: 'Heavy', hp: 17, move: 2, range: 1, power: 7 },
] as const;

// Terrain on the board. Cost is movement points to enter; cover is
// subtracted from incoming damage. Deep water cannot be entered, so
// both companies are funnelled through Silt Gate.
const TERRAIN = [
  { name: 'Meadow', cost: 1, cover: 0 },
  { name: 'Reeds', cost: 2, cover: 1 },
  { name: 'Alder grove', cost: 2, cover: 2 },
  { name: 'High bank', cost: 2, cover: 1, note: 'Threadbow range +1, attacks +1' },
  { name: 'Towpath', cost: 1, cover: 0 },
  { name: 'Silt Gate', cost: 1, cover: 2, note: 'the objective' },
  { name: 'Deep water', cost: null, cover: 0, note: 'impassable' },
] as const;

// Deterministic screenshot states, all with ?seed=7. The contact sheet
// uses attack, move and win, in that order.
const STATES = [
  { file: 'screenshots/1-attack.jpg', url: '?seed=7&state=attack',
    shows: 'Round 3. A Threadbow has the gate Lockback in range; the forecast reads 4 dealt, 0 taken.' },
  { file: 'screenshots/2-move.jpg', url: '?seed=7&state=move',
    shows: 'Round 3. Reachable tiles in teal, strike range dashed, the enemy Lockback holding Silt Gate.' },
  { file: 'screenshots/3-win.jpg', url: '?seed=7&state=win',
    shows: 'Round 5. Gate secured, survivors and damage totals on the results panel.' },
  { file: 'screenshots/4-deploy.jpg', url: '?seed=7&state=deploy',
    shows: 'Round 2. Both companies forming up at the crossing after the first exchange.' },
] as const;

const RULES = [
  'Each unit may move once and act once per turn, in either order.',
  'Selecting a target shows a forecast: damage dealt and counter taken.',
  'A surviving defender counters when the attacker is inside its range.',
  'Attacking from behind adds damage, most of all for the Skimmer.',
  'The Sapmender heals an ally for up to 5 HP instead of striking.',
  'Win by holding Silt Gate through two consecutive ends of your turns.',
  'Routing the other company also wins, whichever comes first.',
  'Veteran difficulty toughens the Rust Court and sharpens its AI.',
] as const;

// Scorer caps: at most four screenshots of 256 KiB each, a bounded
// game tree, and a text budget that shapes the dossier bytes.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function fail(message: string): never {
  console.error('Weirwake: ' + message);
  process.exit(1);
}

// --- 1. Verify the shipped files -------------------------------------
const pagePath = join(root, 'game', 'index.html');
if (!existsSync(pagePath)) fail('game/index.html is missing');
const page = readFileSync(pagePath, 'utf8');
if (!page.includes('<title>Weirwake</title>')) fail('game page has no Weirwake title');
for (const state of ['deploy', 'move', 'attack', 'enemy', 'win', 'lose']) {
  if (!page.includes("'" + state + "'")) fail('game page lacks the ' + state + ' state');
}
for (const unit of UNITS) {
  if (!page.includes(unit.name)) fail('game page lacks the ' + unit.name);
}
// The page must stay self-contained: the only URL it may carry is the
// empty favicon. Anything fetched would break offline play.
const external = page.match(/https?:\/\/[^\s"'<>]+/g) ?? [];
if (external.length > 0) fail('game page references the network: ' + external[0]);
if (/<script[^>]+src=|<link[^>]+href=["'](?!data:)/.test(page)) {
  fail('game page loads an external script or stylesheet');
}
for (const state of STATES) {
  const shot = join(root, state.file);
  if (!existsSync(shot)) fail(state.file + ' is missing');
  const bytes = statSync(shot).size;
  if (bytes > caps.screenshots.max_bytes) fail(state.file + ' is over 256 KiB');
}

// --- 2. Copy the entry into the output directory ---------------------
mkdirSync(outDir, { recursive: true });
cpSync(join(root, 'game'), join(outDir, 'game'), { recursive: true });
mkdirSync(join(outDir, 'screenshots'), { recursive: true });
cpSync(join(root, 'screenshots'), join(outDir, 'screenshots'), { recursive: true });

// --- 3. Dossier and manifest -----------------------------------------
const manifest = {
  game: 'Weirwake',
  subtitle: 'Battle for Silt Gate',
  board: { width: 11, height: 6 },
  factions: ['Reedbound', 'Rust Court'],
  objective: 'Hold Silt Gate through two consecutive ends of your own turns, or rout the enemy.',
  units: UNITS,
  terrain: TERRAIN,
  rules: RULES,
  screenshotStates: STATES,
  page: {
    path: 'game/index.html',
    bytes: Buffer.byteLength(page),
    sha256: createHash('sha256').update(page).digest('hex'),
  },
  controls: 'Mouse or touch to select, move and strike; arrow keys aim, Enter acts, E ends the turn, Esc pauses.',
};
writeFileSync(join(outDir, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n');

try {
  const dossier = buildDossier(outDir, caps);
  writeFileSync(join(outDir, 'dossier.json'), dossier);
  console.log('Weirwake: checks passed, dossier.json written (' + dossier.length + ' bytes).');
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error('Weirwake: dossier refused: ' + err.message);
  process.exitCode = 1;
}
