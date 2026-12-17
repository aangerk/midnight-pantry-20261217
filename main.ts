// Midnight Pantry Rescue Recipe Cards — entry for make.fun.
// Deterministic: writes one fixed recipe card to entry.txt.
// Node standard library only; no network, randomness, or clock.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Ingredient amounts in grams (milk counted 150 ml = 150 g).
const amounts = {
  bread: 120,
  milk: 150,
  egg: 50,
  cheese: 40,
  peas: 60,
  butter: 10,
  mustard: 5,
  salt: 2,
  pepper: 1,
};
const total = Object.values(amounts).reduce((a, b) => a + b, 0);

const entry = `Midnight Cheese-and-Pea Bread Skillet
Stale bread, one egg, last of the cheese: 15 minutes, one pan. Serves 1 (438 g).
Ingredients: 120 g stale bread, 2 cm cubes; 150 ml milk; 1 egg (50 g); 40 g grated hard cheese; 60 g frozen peas; 10 g butter; 5 g (1 tsp) Dijon mustard; 2 g salt; 1 g pepper; pinch of chilli flakes.
1) Whisk milk, egg, mustard, salt, pepper. Fold in bread and peas; rest 5 minutes, pressing once, so cubes drink up custard but keep their shape.
2) Melt butter in a 20 cm nonstick pan, medium-low heat. Add mixture, pat 2 cm thick, scatter cheese. Cover, cook 4 minutes, until edges crisp and pull from the pan, centre just set.
3) Uncover; if centre still wobbles wet, cover 1 minute more. Fold once like a rough omelette, cook 2 minutes for browned patches. Rest 2 minutes; eat from the pan.
Pro tip: warm the milk 30 seconds first—warm custard soaks stale crumb instead of pooling, so the bottom fries, not steams.`;

// Self-checks: gate is 1-1000 characters; the brief asks for 600-950.
if (total !== 438) throw new Error(`amounts sum to ${total}, expected 438`);
if (entry.length < 600 || entry.length > 950) {
  throw new Error(`entry is ${entry.length} characters, outside 600-950`);
}
for (const needle of ["Ingredients:", "120 g", "150 ml", "Pro tip:", "438 g"]) {
  if (!entry.includes(needle)) throw new Error(`missing: ${needle}`);
}
if (entry.split("\n").length < 6) throw new Error("entry must be multi-line");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(`wrote entry.txt (${entry.length} characters, ${total} g total)`);
