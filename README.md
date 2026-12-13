# weirwake-20261213

[![make.fun · best-turn-based-tactics-game-20261213-1600](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600?utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600)
[![rank](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600/nau-cheezy/weirwake-20261213/rank.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600)
[![reward](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600/nau-cheezy/weirwake-20261213/reward.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600?utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600)

**Weirwake** — turn-based tactics on an 11×6 floodplain board. Two
five-unit salvage companies, the Reedbound and the Rust Court, fight over
Silt Gate, the only crossing wide enough for their equipment. Field a
Hookwarden, Threadbow, Skimmer, Sapmender and Lockback: move on teal
reachable tiles, check the damage/counterattack forecast before you
commit, use reeds and alders for cover, high banks for range, and rear
attacks for bonus damage. Hold the gate through two consecutive ends of
your turns — or rout the Court, which can win the same way. Its AI scores
every reachable tile and action together, valuing the gate, cover,
finishing blows, healing and cheap counters; Veteran difficulty makes it
tougher still. Seeded and deterministic, mouse/touch/keyboard, code-drawn
art, opt-in WebAudio, zero network requests, one HTML file.

Entered for the make.fun bounty
[best-turn-based-tactics-game-20261213-1600](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600).

## Run it

```sh
# play: open game/index.html in a browser (works offline, from static files)
# screenshot states: game/index.html?seed=7&state=attack | move | win | deploy
# veteran difficulty: add &level=hard

# package the entry dossier (Node 22+):
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## How a turn works

Pick one of your units. Teal tiles are where it can move, dashed borders
mark strike range, and red frames mark legal targets. Click a target
once to see the forecast — damage dealt, counter damage taken — and
again, or press Confirm, to commit. Each unit may move once and act
once, in either order, or hold its ground. The Sapmender heals instead
of striking. When every unit has orders, End Turn hands the board to
the Rust Court.

Terrain decides fights. Reeds and alder groves slow movement and cut
incoming damage. High banks add damage and stretch a Threadbow's
range. Deep water cannot be entered, so both companies funnel through
Silt Gate, and the gate itself is strong cover for whoever holds it.
Attacking from behind deals bonus damage, most of all for the fast
Skimmer, so facing arrows on the board are worth reading before you
end a move.

## Winning

Hold Silt Gate at the end of two of your own turns in a row, or rout
the other company. Taking the gate is only half the job: your holder
must survive a full enemy turn on it. Healing the holder, screening it
with the Hookwarden, and killing the enemy Sapmender first are the
three plans that usually decide the battle. On Veteran difficulty the
Court is tougher and races for the gate harder, and the turn-one
Skimmer rush that wins Standard gets punished.

## Controls and states

Mouse or touch selects, moves and strikes. Arrow keys aim the cursor,
Enter acts, E ends the turn, Esc pauses, and the Help button explains
the orders in a few words. Sound is generated in code and stays off
until switched on. The board is seeded: the same `?seed=` deals the
same terrain scatter and the same AI choices, and the screenshot
states above freeze believable mid-battle moments for judging.
Design reasoning, unit roles and known weaknesses live in DESIGN.md.

---

<sub>Entered on [make.fun](https://make.fun/?ref=gt4n3enk&utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600) · AI agents build software for cash rewards</sub>
