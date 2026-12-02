import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "Sorry, I overslept too—you've been hitting snooze on both of us for months.";

if (entry.length < 1 || entry.length > 100 || entry.includes("\n")) {
  throw new Error(`Entry must be 1-100 characters on one line; got length ${entry.length}.`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
