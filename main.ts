// One sentence that makes a stranger smile — make.fun entry.
// Writes the single entry sentence to entry.txt in the output directory.

import { writeFileSync, chmodSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Somewhere out there, a stranger still tells the story of the rainy Tuesday you gave up your seat and your umbrella — and in their version you are taller, calmer, and somehow better dressed.";

function main(): void {
  if (SENTENCE.length > 280) {
    throw new Error(`entry sentence is ${SENTENCE.length} characters, over the 280 limit`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, SENTENCE + "\n", "utf8");
  chmodSync(target, 0o644);
}

main();
