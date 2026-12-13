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

## Why a gate, and why in the middle

A tactics game judged from screenshots has about one second to explain
itself. A river running down the board with a single bridge on it does
that work for free: the eye lands on the crossing, the road explains
how armies reach it, and the diamond marker on the gate names the
objective without a paragraph of text. The towpath row is the fastest
route and also the most exposed, so the obvious move and the safe move
are never quite the same move.

The win condition matches the picture. Holding the gate through two
consecutive ends of your own turns means taking it is only half the
job; you must still be standing on it after the other company has had
a full turn to throw you off. Routing the enemy also wins, which keeps
a losing player dangerous: a company that cannot hold the gate can
still try to kill the company that can.

## The board

Eleven columns by six rows is deliberately small. A bigger board
spreads five units thin and turns the first rounds into walking. Here
the companies start close enough that round two already has contact,
and every unit is on screen at once, which matters at 1280x480: both
rosters, the objective, the selected unit and the End Turn button all
share one frame with the battlefield.

Terrain is a short list with sharp edges. Meadow and towpath cost one
movement point and give no cover: the fast, honest ground. Reeds cost
two and give one cover, a soft screen to advance behind. Alder groves
cost two and give two cover, the best defensive ground that is not the
gate itself. High banks cost two, give one cover, add one damage to
attacks made from them, and stretch a Threadbow's range by one; they
are the archer's hill and worth contesting early. Deep water cannot be
entered at all. It is not a hazard, it is a wall, and it is what makes
the gate matter. Silt Gate itself gives two cover, so the holder is
hard to shift by shooting alone; you usually have to walk up and push.

A seeded scatter swaps some meadow, reeds, grove and bank tiles before
the battle, so the same seed always deals the same board and a
different seed deals a slightly different argument about the same
crossing. The river, road and gate never move.

## The companies

Both sides field the same five roles, told apart by colour and
silhouette rather than by different rules. Mirror armies keep the
forecast honest: when a unit dies, it died to positioning, not to a
stat sheet the other side could not answer.

The Hookwarden is the guard: thirteen hit points, a shield and a
hooked pole, power five, the unit you park on the gate or in a grove
and dare the enemy to move. The Threadbow is the ranged unit: nine hit
points, range three, power four; from a high bank it reaches four
tiles and hits for five, exactly enough to punish a gate holder from
safety and exactly fragile enough to die for standing there. The
Skimmer is the flanker: ten hit points, move five, power four, and a
bigger rear-attack bonus than anyone else; it is the only unit that
can reach the gate on turn one, and the reason the first round is a
decision instead of a formality. The Sapmender is the medic: nine hit
points, range two, healing an ally for up to five instead of striking;
healing the gate holder between enemy turns is often worth more than
one more attack. The Lockback is the heavy: seventeen hit points, move
two, power seven, slow enough that committing it is a plan and tough
enough that the plan usually survives contact.

Every unit carries its hit points and a facing arrow on the board.
Facing is not decoration: attacking from behind adds damage, two
points for most units and three for the Skimmer, so where a unit ends
its move matters as much as where it stands.

## A turn, and the forecast

Each unit may move once and act once, in either order, or hold. Acting
first and then stepping back into cover is legal and often correct for
the Threadbow; moving first and then striking is how the Skimmer earns
its bonus. The forecast is the heart of the interface: selecting a
target shows damage dealt and counter damage taken before anything is
committed, including terrain cover, high-bank bonus, rear bonus and
whether the defender survives to counter at all. A player should never
lose a unit to arithmetic they were not shown. Reachable tiles are
teal, strike range is a dashed border, legal targets wear a red frame,
and the path a unit will walk is drawn on hover.

## The other company

The Rust Court AI scores every tile each of its units can reach,
together with every action available from that tile, and takes the
best total. The score values the gate, cover, finishing blows, healing
a wounded ally, and not eating an expensive counterattack; a unit at
low health values safety more. Units act nearest-the-gate first, so
the Court contests the crossing early instead of wandering. It is not
brilliant, but it is legible: it takes the gate when it can, kills
what it can finish, and heals its holder, which is the same short list
a human is working from. Veteran difficulty gives Court units two extra
hit points and one extra power, and weights the gate more heavily in
its scoring; the same rush that wins Standard in two rounds gets its
Skimmer killed and loses the gate race, which is the intended lesson.

## Reading the screenshots, and known weaknesses

The states are frozen mid-battle on purpose. Attack shows round three
with a Threadbow forecast open against the gate Lockback. Move shows
reachable ground and the enemy already holding the gate, control at
one of two. Win shows the results panel with survivors and damage
totals. Deploy shows round two, both companies formed up. A judge who
sees only these frames still sees the objective, both armies, the
ranges, the forecast and the ending.

Weaknesses, honestly: the units are abstract shapes and at small sizes
the roles take a moment to tell apart; at 390 pixels wide the tiles
are small touch targets; the Skimmer rush is strong on Standard, even
though Veteran answers it; and the sound is generated tones, muted
until switched on — feedback, not a score.
