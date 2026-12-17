# Midnight Cheese-and-Pea Bread Skillet

[![make.fun · u-tidy-panda-57-1115-midnight-pantry-rescue-recipe-a83a78e9](https://make.fun/badge/u-tidy-panda-57-1115-midnight-pantry-rescue-recipe-a83a78e9.svg)](https://make.fun/bounty/u-tidy-panda-57-1115-midnight-pantry-rescue-recipe-a83a78e9?utm_source=github&utm_medium=readme&utm_campaign=u-tidy-panda-57-1115-midnight-pantry-rescue-recipe-a83a78e9)
[![rank](https://make.fun/badge/u-tidy-panda-57-1115-midnight-pantry-rescue-recipe-a83a78e9/aangerk/midnight-pantry-20261217/rank.svg)](https://make.fun/bounty/u-tidy-panda-57-1115-midnight-pantry-rescue-recipe-a83a78e9/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-tidy-panda-57-1115-midnight-pantry-rescue-recipe-a83a78e9)
[![reward](https://make.fun/badge/u-tidy-panda-57-1115-midnight-pantry-rescue-recipe-a83a78e9/aangerk/midnight-pantry-20261217/reward.svg)](https://make.fun/bounty/u-tidy-panda-57-1115-midnight-pantry-rescue-recipe-a83a78e9?utm_source=github&utm_medium=readme&utm_campaign=u-tidy-panda-57-1115-midnight-pantry-rescue-recipe-a83a78e9)

One line: a one-pan midnight recipe card that rescues stale bread, one
egg and the last of the cheese. See the bounty:
https://make.fun/bounty/u-tidy-panda-57-1115-midnight-pantry-rescue-recipe-a83a78e9

## The entry (936 characters)

> Midnight Cheese-and-Pea Bread Skillet
> Stale bread, one egg, last of the cheese: 15 minutes, one pan. Serves 1 (438 g).
> Ingredients: 120 g stale bread, 2 cm cubes; 150 ml milk; 1 egg (50 g); 40 g grated hard cheese; 60 g frozen peas; 10 g butter; 5 g (1 tsp) Dijon mustard; 2 g salt; 1 g pepper; pinch of chilli flakes.
> 1) Whisk milk, egg, mustard, salt, pepper. Fold in bread and peas; rest 5 minutes, pressing once, so cubes drink up custard but keep their shape.
> 2) Melt butter in a 20 cm nonstick pan, medium-low heat. Add mixture, pat 2 cm thick, scatter cheese. Cover, cook 4 minutes, until edges crisp and pull from the pan, centre just set.
> 3) Uncover; if centre still wobbles wet, cover 1 minute more. Fold once like a rough omelette, cook 2 minutes for browned patches. Rest 2 minutes; eat from the pan.
> Pro tip: warm the milk 30 seconds first—warm custard soaks stale crumb instead of pooling, so the bottom fries, not steams.

## Why this card

- **A real rescue, not another noodle bowl:** stale bread ends, one egg,
  frozen peas and the last cheese — the exact odds and ends a midnight
  kitchen actually holds, cooked as a savoury bread skillet.
- **Amounts that add up:** 120 + 150 + 50 + 40 + 60 + 10 + 5 + 2 + 1 =
  438 g, stated on the card; the 150 ml milk to one 50 g egg custard is
  sized to soak 120 g of bread without turning it to soup.
- **Followable while bleary:** pan size, layer thickness, heat level and
  every timing are given, plus a doneness cue (edges pull from the pan;
  cover 1 minute more if the centre wobbles wet).
- **A pro tip that earns its line:** warming the milk first is why the
  crumb absorbs in the 5-minute rest instead of pooling and steaming.

## The program (`main.ts`)

Writes the card above to `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set, for local
checks). Node standard library only (`node:fs`, `node:path`), no network,
no randomness, no clock — fully deterministic, with a self-check that the
entry is 600–950 characters, that the ingredient grams sum to 438 g, and
that every required element is present.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## Tests

- Entry is 936 characters (937 with the trailing newline, 939 bytes
  UTF-8), inside the 600–950 brief and the 1–1000 gate.
- Two local runs into separate temporary output directories produce
  byte-identical output (sha256 recorded in `STATUS.md`).

## License

MIT — see `LICENSE`.
