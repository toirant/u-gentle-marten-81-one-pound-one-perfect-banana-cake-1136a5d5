// One Pound, One Perfect Banana Cake
// make.fun bounty: u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5
//
// The program writes one complete classic banana cake recipe, built on one
// pound each of flour, butter, sugar, eggs and very ripe bananas, to
// /output/entry.txt. The recipe is capped at 1000 characters by the bounty
// gate, so the text is kept tight while still covering ingredients in lb
// and grams, ordered mixing and baking steps with times and temperatures,
// two variations and three fail-proof tips.
//
// Run with Node 22+: `node main.ts`
// The output directory defaults to /output (mounted by the grader). For a
// local run, override it: `OUTPUT_DIR=./output node main.ts`
// The program creates the directory if it is missing, but never deletes it.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `One-Pound Banana Cake

Flour, butter, sugar, eggs, very ripe bananas: 1 lb (454 g) each; eggs 8-9 large, bananas 454 g peeled, 4-5. 2 tsp baking powder, 1 tsp soda, 1 tsp vanilla, 1/2 tsp salt.

Oven 350F (175C); grease a 9x5 in loaf pan. Cream butter and sugar 3-4 min until pale. Beat in eggs one at a time, then vanilla and mashed bananas. Fold in flour, leavening, salt until combined. Bake 55-65 min until a skewer comes out clean. Cool 10 min in pan. Golden crust, tender moist crumb, caramelised banana aroma.

Variations: (1) Chocolate-chip walnut: fold in dark chocolate chips and toasted walnuts. (2) Brown-butter cinnamon: brown butter, swirl in cinnamon sugar.

Tips: (1) Moist crumb: nearly black bananas, mashed not pureed; pull at the first clean skewer. (2) Even rise: cream butter and sugar 3-4 min until pale; fold flour in gently, stop when streaks vanish. (3) Banana flavour: ripe bananas, vanilla, salt make banana louder; batter should smell strongly of banana.`;

// The bounty gate rejects entries over 1000 characters, so refuse to write
// an over-long recipe rather than silently submitting an invalid one.
if (RECIPE.length < 1 || RECIPE.length > 1000 || RECIPE.trim().length === 0) {
  throw new Error(`Recipe must be 1-1000 characters, got ${RECIPE.length}`);
}

function main(): void {
  const outputDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  const outPath = join(outputDir, "entry.txt");
  writeFileSync(outPath, RECIPE, "utf8");
  console.log(`Wrote ${RECIPE.length} characters to ${outPath}`);
}

main();
