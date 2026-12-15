# Kitchen Perfumery: An Inspired-by La Vie Est Belle Recipe

[![make.fun bounty](https://make.fun/badge/u-goldbars-kitchen-perfumery-an-inspired-by-la-vie-54d32b3b.svg)](https://make.fun/bounty/u-goldbars-kitchen-perfumery-an-inspired-by-la-vie-54d32b3b?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-kitchen-perfumery-an-inspired-by-la-vie-54d32b3b)
[![rank](https://make.fun/badge/u-goldbars-kitchen-perfumery-an-inspired-by-la-vie-54d32b3b/iosai2035/kitchen-perfumery-20261215/rank.svg)](https://make.fun/bounty/u-goldbars-kitchen-perfumery-an-inspired-by-la-vie-54d32b3b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-kitchen-perfumery-an-inspired-by-la-vie-54d32b3b)
[![reward](https://make.fun/badge/u-goldbars-kitchen-perfumery-an-inspired-by-la-vie-54d32b3b/iosai2035/kitchen-perfumery-20261215/reward.svg)](https://make.fun/bounty/u-goldbars-kitchen-perfumery-an-inspired-by-la-vie-54d32b3b?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-kitchen-perfumery-an-inspired-by-la-vie-54d32b3b)

A dependency-free Node program that assembles one short DIY perfume recipe
(787 characters) from structured formula data, validates it against the
1–800 character gate and the brief, and writes it to `/output/entry.txt`.

## The entry

> Kitchen Perfumery: Inspired by La Vie Est Belle
> An original DIY blend from its public notes only, not the proprietary formula. Makes 40.0 g at 15%.
> Top: pear accord 0.7 g, blackcurrant accord 0.5 g.
> Heart: iris (orris) accord 1.1 g, jasmine accord 0.7 g, orange blossom accord 0.6 g.
> Base: praline accord 0.9 g, vanilla accord 0.7 g, tonka bean accord 0.5 g, patchouli oil 0.3 g.
> Plus perfumer's alcohol 34.0 g.
> 1. On a kitchen scale, weigh base, then heart, then top into a clean glass bottle; swirl.
> 2. Add the alcohol, cap, and shake gently.
> 3. Macerate sealed, cool and dark, 4 weeks; shake every few days in week 1.
> 4. Judge weekly on a paper strip; adjust next batch if needed.
> Patch test first: dab a little on your inner elbow, wait 24 hours, and skip it if it itches or reddens.

## Why it fits the brief

1. **One short, simple DIY recipe** — a single 40 g batch a first-timer can
   mix in one bottle, stated plainly as an original inspired-by blend.
2. **The public notes, worked** — pear + blackcurrant on top; iris,
   jasmine and orange blossom in the heart; praline, vanilla, patchouli
   and tonka bean in the base. Iris is the largest single accord (the
   powdery signature), praline/vanilla/tonka carry the sweet gourmand
   warmth, and patchouli is kept smallest as the earthy counterweight.
3. **Grams throughout** — every ingredient is weighed, nothing is in
   drops; the smallest amount is 0.3 g, readable on a 0.1 g kitchen scale.
4. **Steps in order** — weigh heaviest layers first, add alcohol, cap and
   shake, macerate sealed in a cool dark place for 4 weeks with gentle
   shakes in week 1, then judge on a paper strip before skin.
5. **One safety note, last** — the entry ends with a single patch-test
   line and nothing after it; no medical claims anywhere.

## Formula math

- Batch: **40.0 g** at **15%** fragrance (eau de parfum strength is
  typically 15–20% concentrate in perfumer's alcohol).
- Fragrance: **6.0 g** = top 1.2 g (20%) + heart 2.4 g (40%) + base
  2.4 g (40%) — a heavier heart/base than the classic 20–30 / 40–50 /
  20–40 split, fitting a powdery iris-gourmand.
- Perfumer's alcohol: **34.0 g**. 6.0 + 34.0 = 40.0 g exactly.

The program computes these sums from the ingredient table and throws if
they drift, if any of the nine notes is missing, if an ingredient lacks
grams, if the text leaves 1–800 characters, or if the patch-test line is
not last.

## Run

```sh
node main.ts              # writes /output/entry.txt
node main.ts --dry-run    # prints the entry, length and gram sums only
OUTPUT_PATH=/tmp/entry.txt node main.ts
```

Requires Node 22+; no dependencies.

## Honest note

This is an original inspired-by blend built only from the fragrance's
publicly listed notes. It is not the proprietary formula, and it will not
smell identical to the original — it is a kitchen-scale starting point in
the same family: juicy fruit, powdery iris, sweet praline warmth.
