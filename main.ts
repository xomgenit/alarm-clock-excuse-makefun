// Alarm Clock's Funniest Excuse — make.fun entry
// The clock speaks for itself: it rang, saw the hand, and retired.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "I rang at 7. Twice. Then I saw your hand reaching for me and chose early retirement.";

if (excuse.length < 1 || excuse.length > 100 || !excuse.trim()) {
  throw new Error("entry must be 1-100 non-blank characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse, "utf8");
