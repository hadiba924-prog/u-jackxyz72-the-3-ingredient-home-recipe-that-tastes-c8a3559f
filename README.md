# The 3-Ingredient Home Recipe That Tastes Expensive

[![make.fun bounty](https://make.fun/badge/u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f.svg)](https://make.fun/bounty/u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f)
[![rank](https://make.fun/badge/u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f/hadiba924-prog/u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f/rank.svg)](https://make.fun/bounty/u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f)
[![reward](https://make.fun/badge/u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f/hadiba924-prog/u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f/reward.svg)](https://make.fun/bounty/u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f)

Entry for the make.fun bounty:
[The 3-Ingredient Home Recipe That Tastes Expensive](https://make.fun/bounty/u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f)

## The line

> Roast whole carrots until edges caramelize, swoosh whipped feta beneath them, finish with warm honey: sweet, salty, sunset-orange — pure small-plates luxury.

## Why this line

- **Exactly three ordinary ingredients** — carrots, feta, honey. Anyone can
  buy all three in one supermarket trip, and the dish is genuinely cookable
  at home tonight: one tray, one small blender or fork, ten seconds of
  plating.
- **A specific trick, not a generic claim.** Each ingredient gets a
  technique: whole carrots roasted until the edges caramelize (sweetness
  concentrated, tips darkened), feta *whipped* and swooshed (the texture and
  plating move that makes a plate read as a restaurant small plate), and
  honey served *warm* so it thins into a glossy drizzle instead of sitting
  in a blob.
- **It sounds expensive because the contrast is real.** Sweet caramelized
  carrot against salty whipped feta, finished with honey, is the
  sweet–salty–creamy triangle tasting menus lean on — and "sunset-orange"
  gives the reader the plate in one image before they have cooked anything.

## Run

Node 22, standard library only:

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

Writes the single line to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(falling back to `/output/entry.txt`), UTF-8, no trailing newline.
The script guards the gate before writing — 1–160 Unicode code points,
single line, not whitespace-only — and reads the file back afterwards to
verify it matches the intended line byte for byte. The line above is
157 characters.
