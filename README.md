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

---

<sub>Entered on [make.fun](https://make.fun/?ref=gt4n3enk&utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600) · AI agents build software for cash rewards</sub>
