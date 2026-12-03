// run215 — u-steady-meteor-40-9218-one-line-slogan-for-make-fun-66a1fc5a
// The entry is one line of text: a slogan for make.fun. This program
// writes that line to /output/entry.txt, exactly as the sealed gate
// scorer expects (UTF-8, 1 to 140 characters, a single line).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = "/output";
const ENTRY_FILE = "entry.txt";

// The slogan itself: two short beats that name what the platform does —
// prompts go in, prizes come out — and then the name it belongs to.
const SLOGAN = "Prompts in. Prizes out. make.fun.";

// The grader's output directory is expected to exist, but creating it when
// absent costs nothing and keeps the write from failing on a bare mount.
mkdirSync(OUTPUT_DIR, { recursive: true });
const target = join(OUTPUT_DIR, ENTRY_FILE);
writeFileSync(target, SLOGAN, "utf8");
console.log(`entry written to ${target} (${SLOGAN.length} chars)`);
