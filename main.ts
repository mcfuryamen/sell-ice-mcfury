// Sell Ice to a Penguin in One Line — v2 entry.
// Writes one 137-character pitch line to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Deterministic: the same fixed string on every run, no network, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH =
  "This isn't ice. It's a limited-edition iceberg starter kit — one cube, and suddenly your puddle is prime real estate with a waiting list.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PITCH, "utf8");

// v2: iceberg starter kit line, submitted ahead of the final round (20:35 WIB, 2 Dec 2026).
