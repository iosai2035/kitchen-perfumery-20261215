// Kitchen Perfumery — an original inspired-by La Vie Est Belle recipe.
// Dependency-free, Node 22+. Assembles one entry text from structured
// formula data, validates it against the gate and the brief, then
// writes it to $OUTPUT_PATH (default /output/entry.txt).
// --dry-run prints instead of writing.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

interface Ingredient {
  note: string; // public note this accord/oil stands for
  label: string; // how it appears in the recipe
  grams: number;
}

interface Layer {
  name: "Top" | "Heart" | "Base";
  items: Ingredient[];
}

// 40.0 g batch at 15% (eau de parfum strength): 6.0 g of fragrance
// accords/oils + 34.0 g perfumer's alcohol. Every amount is >= 0.3 g
// so a 0.1 g kitchen scale can weigh it. The split leans into the
// powdery iris heart and sweet gourmand base this scent is known for,
// with patchouli kept small as the earthy counterweight.
const LAYERS: Layer[] = [
  {
    name: "Top",
    items: [
      { note: "pear", label: "pear accord", grams: 0.7 },
      { note: "blackcurrant", label: "blackcurrant accord", grams: 0.5 },
    ],
  },
  {
    name: "Heart",
    items: [
      { note: "iris", label: "iris (orris) accord", grams: 1.1 },
      { note: "jasmine", label: "jasmine accord", grams: 0.7 },
      { note: "orange blossom", label: "orange blossom accord", grams: 0.6 },
    ],
  },
  {
    name: "Base",
    items: [
      { note: "praline", label: "praline accord", grams: 0.9 },
      { note: "vanilla", label: "vanilla accord", grams: 0.7 },
      { note: "tonka bean", label: "tonka bean accord", grams: 0.5 },
      { note: "patchouli", label: "patchouli oil", grams: 0.3 },
    ],
  },
];

const ALCOHOL_GRAMS = 34.0;
const EXPECTED_FRAGRANCE_GRAMS = 6.0;
const EXPECTED_BATCH_GRAMS = 40.0;
const PATCH_TEST_LINE =
  "Patch test first: dab a little on your inner elbow, wait 24 hours, and skip it if it itches or reddens.";

const fmt = (g: number): string => g.toFixed(1);

function layerLine(layer: Layer): string {
  const parts = layer.items.map((i) => `${i.label} ${fmt(i.grams)} g`);
  return `${layer.name}: ${parts.join(", ")}.`;
}

function buildEntry(): string {
  const lines = [
    "Kitchen Perfumery: Inspired by La Vie Est Belle",
    "An original DIY blend from its public notes only, not the proprietary formula. Makes 40.0 g at 15%.",
    ...LAYERS.map(layerLine),
    `Plus perfumer's alcohol ${fmt(ALCOHOL_GRAMS)} g.`,
    "1. On a kitchen scale, weigh base, then heart, then top into a clean glass bottle; swirl.",
    "2. Add the alcohol, cap, and shake gently.",
    "3. Macerate sealed, cool and dark, 4 weeks; shake every few days in week 1.",
    "4. Judge weekly on a paper strip; adjust next batch if needed.",
    PATCH_TEST_LINE,
  ];
  return lines.join("\n");
}

function fragranceGrams(): number {
  return LAYERS.flatMap((l) => l.items).reduce((s, i) => s + i.grams, 0);
}

function validate(entry: string): { chars: number; fragrance: number; batch: number } {
  const chars = [...entry].length;
  if (chars < 1 || chars > 800) throw new Error(`entry length ${chars} outside 1-800`);
  if (entry.trim().length === 0) throw new Error("entry is only whitespace");

  // All nine public notes must be named.
  const lower = entry.toLowerCase();
  for (const layer of LAYERS) {
    for (const item of layer.items) {
      if (!lower.includes(item.note)) throw new Error(`missing note: ${item.note}`);
      // Every ingredient line must carry its grams.
      if (!entry.includes(`${item.label} ${fmt(item.grams)} g`)) {
        throw new Error(`ingredient without grams: ${item.label}`);
      }
      if (item.grams < 0.3) throw new Error(`unweighable amount: ${item.label}`);
    }
  }
  if (!entry.includes(`perfumer's alcohol ${fmt(ALCOHOL_GRAMS)} g`)) {
    throw new Error("alcohol amount missing");
  }

  // The math must add up: 6.0 g fragrance, 40.0 g batch (15%).
  const fragrance = fragranceGrams();
  const batch = fragrance + ALCOHOL_GRAMS;
  if (Math.abs(fragrance - EXPECTED_FRAGRANCE_GRAMS) > 1e-9) {
    throw new Error(`fragrance sum ${fragrance} != ${EXPECTED_FRAGRANCE_GRAMS}`);
  }
  if (Math.abs(batch - EXPECTED_BATCH_GRAMS) > 1e-9) {
    throw new Error(`batch sum ${batch} != ${EXPECTED_BATCH_GRAMS}`);
  }

  // The patch-test note must be the final line, nothing after it.
  const lines = entry.split("\n");
  if (lines[lines.length - 1] !== PATCH_TEST_LINE) {
    throw new Error("patch-test note is not the final line");
  }
  return { chars, fragrance, batch };
}

function main(): void {
  const entry = buildEntry();
  const { chars, fragrance, batch } = validate(entry);
  const dryRun = process.argv.includes("--dry-run");

  console.log(entry);
  console.log("---");
  console.log(`characters: ${chars} / 800`);
  console.log(`fragrance: ${fmt(fragrance)} g, alcohol: ${fmt(ALCOHOL_GRAMS)} g, batch: ${fmt(batch)} g (${Math.round((fragrance / batch) * 100)}%)`);
  for (const layer of LAYERS) {
    const grams = layer.items.reduce((s, i) => s + i.grams, 0);
    console.log(`${layer.name.toLowerCase()}: ${fmt(grams)} g (${Math.round((grams / fragrance) * 100)}% of fragrance)`);
  }

  if (dryRun) {
    console.log("dry run: nothing written");
    return;
  }
  const out = process.env.OUTPUT_PATH ?? "/output/entry.txt";
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, entry, "utf8");
  console.log(`written: ${out}`);
}

main();
