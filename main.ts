import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ANSWER =
  'One star for Earth: locals use 7,000 incompatible mouth-noise systems and scream when I blink sideways, yet crisp herb-packed falafel made me learn "two more" in three of them.';

const OUTPUT_DIR =
  process.env.MAKEFUN_OUTPUT_DIR || process.env.MAKEFUN_OUTPUT || "/output";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

if (ANSWER.length < 1 || ANSWER.length > 200) {
  fail(`answer must be 1-200 characters, got ${ANSWER.length}`);
}
if (ANSWER.trim().length === 0) {
  fail("answer must not be only whitespace");
}
if (ANSWER.includes("\n") || ANSWER.includes("\r")) {
  fail("answer must be a single line");
}
if (!ANSWER.endsWith(".")) {
  fail("answer must end with a single period");
}
if (ANSWER.split(".").length !== 2) {
  fail("answer must be exactly one sentence");
}

mkdirSync(OUTPUT_DIR, { recursive: true });
const outPath = join(OUTPUT_DIR, "entry.txt");
writeFileSync(outPath, ANSWER, "utf8");

const back = readFileSync(outPath, "utf8");
if (back !== ANSWER) {
  fail("verification failed: entry.txt does not match the answer");
}
console.log(`wrote ${outPath} (${ANSWER.length} characters)`);
