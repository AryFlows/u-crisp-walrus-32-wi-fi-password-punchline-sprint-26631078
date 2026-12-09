// Wi-Fi Password Punchline Sprint — entry writer.
// Writes the one-line joke to entry.txt in the output directory.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const joke =
  "Dad set the Wi-Fi password to 'getajob2024'; we all got jobs, so now it's 'visityourmother'.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), joke, "utf8");
console.log(`wrote entry.txt (${joke.length} chars)`);
