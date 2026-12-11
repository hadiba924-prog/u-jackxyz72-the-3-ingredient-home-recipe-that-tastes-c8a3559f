// The 3-Ingredient Home Recipe That Tastes Expensive
// Entry for make.fun bounty u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f
//
// Three ordinary ingredients, one restaurant trick each:
// whole carrots roasted until their edges caramelize (concentration),
// feta whipped into a swoosh (texture + plating), warm honey to finish
// (gloss and a sweet counterpoint to the salty cheese).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Roast whole carrots until edges caramelize, swoosh whipped feta beneath them, finish with warm honey: sweet, salty, sunset-orange — pure small-plates luxury.";

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) {
    return fromEnv;
  }
  return "/output";
}

function validate(line: string): void {
  // Gate: UTF-8 text, 1-160 characters (counted as Unicode code points),
  // a single line, and never whitespace-only.
  const codePoints = [...line].length;
  if (codePoints < 1 || codePoints > 160) {
    throw new Error(`entry must be 1-160 characters, got ${codePoints}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be whitespace-only");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  validate(LINE);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  // Exactly one line, UTF-8, no trailing newline.
  writeFileSync(target, LINE, "utf8");
  // Read back and verify byte-for-byte so a truncated or re-encoded
  // write fails loudly instead of submitting a corrupted entry.
  const written = readFileSync(target, "utf8");
  if (written !== LINE) {
    throw new Error("entry.txt read-back does not match the intended line");
  }
  validate(written);
}

main();
