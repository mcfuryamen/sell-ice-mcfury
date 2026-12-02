import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Sell Ice to a Penguin in One Line — entry program.
// Writes the single pitch line (189 characters) to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Deterministic: the same fixed string on every run, no network, no randomness.
const LINE =
  "Look, I know you live on ice \u2014 that's why I'm not selling you ice. I'm selling you the good ice: single-origin glacier, crystal-clear, slow-melting, and it makes your waddle look expensive.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
