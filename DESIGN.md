# Weirwake — design notes

A river mill-weir is the only dry crossing for miles, and the Silt Raiders
want it. You command six Weirwardens (teal) against six raiders (rust red)
on a 12×8 battlefield split by a river: one bridge, one fortified Weir Gate,
reedwoods and hills on both banks.

## Why it reads in one frame

- Two saturated faction colours on a bright daytime board; every unit type
  has its own silhouette (shield wall, bow, spear, staff, sword, low otter)
  plus a role icon badge and an HP bar with the number in it.
- Blue move tiles and red attack tiles appear the moment a unit is picked,
  and the side panel always shows the objective, the selected unit's stats,
  and — before you commit — a damage forecast with the counterattack.
- Screenshot states (`?seed=7&state=move|attack|win|enemy|deploy`) drop the
  viewer into round 3: units already hurt, one raider already routed, the
  gate half-held. It looks like a battle, not a setup screen.

## The tactics

- Six unit types per side: Reedblade (melee), Millstone Guard (heavy),
  Heron Archer (range 2–3, cannot shoot point-blank), Otter Scout (move 6
  flanker), Eel Lancer (reach 1–2), Mist Mender (heals +9).
- Terrain matters: reedwood costs 2 to enter and gives +2 defence, hills
  +1 defence and +1 damage for ranged units, the river is impassable except
  at the bridge, and the Weir Gate gives +3 defence.
- Counterattacks at 60% when the defender can reach back, a +2 flank bonus
  when an ally also touches the target, and two ways to win: rout every
  raider, or end two rounds holding the gate. A raider scout reinforcement
  slips in at round 4 if the first one fell.
- Enemy AI scores every reachable tile by expected damage, kills, terrain
  defence, counterattack risk and distance to the fight; the mender seeks
  the most wounded ally. Normal and Hard difficulties (Hard: raiders +4 HP,
  +1 attack).
- Deterministic seeded randomness (`?seed=`), mouse/touch and full keyboard
  (arrows + Enter, Tab cycles ready units, E ends the turn), pause, restart,
  win/lose screen with battle stats, and WebAudio sound effects generated in
  code, silent until switched on. One self-contained HTML file, no network.
