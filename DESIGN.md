# Weirwake — design notes

Two floodplain salvage companies, the teal Reedbound and the coral Rust
Court, contest Silt Gate: the one crossing wide enough for their gear.
The whole battle fits on an 11×6 daylight board — sage meadows, pale
towpaths, blue water — so the contested crossing reads at a glance.

## Armies

Each side fields the same five roles, told apart by silhouette and kit:

- **Hookwarden** (guard) — shield and hooked pole, holds ground.
- **Threadbow** (ranged) — tall bow, range 3, longer from a high bank.
- **Skimmer** (flanker) — low skiff, move 5, heavy rear-attack bonus.
- **Sapmender** (medic) — lantern staff, heals an ally instead of striking.
- **Lockback** (heavy) — broad plate, 17 HP, slow but hard to shift.

Every unit prints its HP and a facing arrow on the board; there is no
hidden state to dig out of a tooltip.

## Turn structure

On your turn each unit may move once and then strike, heal, or hold —
or act first and move after, ending its orders early. Teal tiles are
reachable ground (weighted pathfinding: reeds, alders and high banks
cost 2, deep water is impassable, occupied tiles block), dashed borders
mark strike range, and red frames mark legal targets. Picking a target
opens a forecast — damage dealt and counterattack taken — before you
confirm; a surviving defender counters only if you are inside its range.

Terrain is the tactics: reeds and alders give cover that cuts damage,
high banks add attack and extend Threadbow range, and deep water funnels
everyone through the gate. Rear attacks deal bonus damage, most of all
for Skimmers, so facing is a real decision.

## Winning

Hold Silt Gate through two consecutive ends of your own turns, or rout
the other company. The Court wins the same way, so sitting on the gate
is never safe — the holder is the obvious target.

## AI

The Court scores every reachable tile together with every legal action
from that tile: gate control, cover, finishing blows, healing, and the
price of the counterattack it would eat. Veteran difficulty toughens
Court units (+2 HP, +1 power) and weights the gate harder.

## Presentation

One self-contained HTML file, no network requests. The layout is a
contact sheet: objective and both rosters left, battlefield centre,
selected unit, forecast and End Turn right. Code-drawn terrain textures
and unit art, shadows, path animation, hit particles, and opt-in
WebAudio feedback. Mouse, touch and keyboard (arrows aim, Enter acts,
E ends turn). Seeds are deterministic: `?seed=7` replays the same map
and AI rolls; `&level=hard` selects Veteran.

Screenshot presets stage a round-3 fight with a casualty already down:
`?seed=7&state=deploy|move|attack|enemy|win|lose`. The attack preset
shows a Threadbow shooting a Lockback from beyond counter range, with
the forecast open; the move preset shows a wounded Hookwarden's teal
reach against a Lockback holding the gate; win shows the "Gate secured"
results panel.
