// One sentence that makes a stranger smile — make.fun entry.
// Writes the single entry sentence to entry.txt in the output directory.

import { writeFileSync, chmodSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "You have already been the kind stranger in at least one story you will never hear, told at a kitchen table by someone who still smiles at the part where you appear.";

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
