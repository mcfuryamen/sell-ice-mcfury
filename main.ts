import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Sell Ice to a Penguin in One Line — entry program.
// Writes the single pitch line (137 characters) to $MAKEFUN_OUTPUT_DIR/entry.txt. v2: Mika judged this line stronger than v1 (margin 2 pairwise).
// Deterministic: the same fixed string on every run, no network, no randomness.
const LINE =
  "This isn't ice. It's a limited-edition iceberg starter kit — one cube, and suddenly your puddle is prime real estate with a waiting list.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

// v2 submitted before final round 3, 20:35 WIB 2 Des 2026.
