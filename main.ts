// SPDX-License-Identifier: MIT
// Midnight Honey-Chilli Toast — entry for make.fun's
// "The Midnight Toast Recipe Contest"
// (u-carbon-forge-the-midnight-toast-recipe-contest-561c0226).
//
// The program writes one fixed, deterministic toast recipe to
// /output/entry.txt. One slice of bread, four pantry ingredients:
// salted butter, runny honey, chilli flakes, flaky sea salt.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const RECIPE = [
  "Midnight Honey-Chilli Toast",
  "",
  "Toast 1 thick slice of white bread until deep golden and crackling at the edges. While it is still steaming, spread 1 tbsp salted butter edge to edge so it melts into every crumb. Drizzle 1 tsp runny honey in slow zigzags, then scatter a pinch of chilli flakes and a tiny pinch of flaky sea salt. Eat at once, standing in the kitchen, while the crust still crackles: crisp, buttery, sweet heat that blooms a second after each bite and fades into salt.",
  "",
].join("\n");

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, RECIPE, "utf8");
console.log(`Wrote ${RECIPE.length} characters to ${outPath}`);
