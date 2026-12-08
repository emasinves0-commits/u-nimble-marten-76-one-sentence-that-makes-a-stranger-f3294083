// One sentence that makes a stranger smile — make.fun entry.
// Writes the single entry sentence to entry.txt in the output directory.

import { writeFileSync, chmodSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "The bus driver still keeps your umbrella taped by his dashboard with a note that says 'for the girl who gave up her seat,' and every day at your stop he glances in the mirror, hoping today you climb aboard and find out the girl was you.";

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
