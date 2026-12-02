// Name the Final Boss — u-shino-name-the-final-boss-bba81f6d
// The final boss is the one who wrote the laws of the world — gravity
// included — and can rewrite them. Two words, said aloud like a title
// card: weight, scale, menace, and nothing borrowed from the usual
// fantasy or sci-fi name parts. Not a post-credits joke, not a dark lord.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUT_PATH = join(OUT_DIR, "entry.txt");
const MAX_CHARS = 60;

const NAME = "Gravity's Author";

function main(): void {
  const words = NAME.trim().split(/\s+/);
  const problems = new Set<string>();
  if (/[\r\n]/.test(NAME)) problems.add("singleLine");
  if (NAME.length < 1 || NAME.length > MAX_CHARS) problems.add("withinChars");
  if (words.length < 1 || words.length > 3) problems.add("oneToThreeWords");
  if (/\./.test(NAME)) problems.add("nameNotSentence");
  if (/dark|lord|void|shadow|doom|chaos|credits|end$/i.test(NAME)) problems.add("noStockParts");
  if (problems.size > 0) {
    throw new Error(`entry failed checks: ${[...problems].join(", ")}`);
  }
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_PATH, NAME, "utf8");
  console.log(`entry: ${NAME}`);
  console.log(`chars: ${NAME.length}/${MAX_CHARS}, words: ${words.length}`);
  console.log(`wrote ${OUT_PATH}`);
}

main();
