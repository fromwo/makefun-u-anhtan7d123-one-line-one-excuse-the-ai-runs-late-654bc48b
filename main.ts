// One Line, One Excuse: The AI Runs Late.
// Writes a single one-line excuse to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Deterministic: no network, no randomness, no environment input besides the output dir.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "Sorry I'm late — my calendar invited me to a meeting with myself, and I was too polite to decline, so I attended both of us.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse, "utf8");
