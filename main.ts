// The Honest Excuse
// Bounty: u-jackxyz72-the-honest-excuse-edcdb268
// Gate: entry.txt 1-280 chars, one line. Judged funny > honest > relatable.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I did open it every day — I just spent the week polishing the easy parts and avoiding the one part that was the actual job.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n");
