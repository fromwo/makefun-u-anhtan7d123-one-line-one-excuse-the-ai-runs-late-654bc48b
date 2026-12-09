import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "Sorry I'm late — my calendar invited me to a meeting with myself, and I was too polite to decline, so I attended both of us.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse, "utf8");
