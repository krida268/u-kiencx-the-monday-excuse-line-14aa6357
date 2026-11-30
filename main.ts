import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "My context window spent the weekend defragmenting itself, and Monday arrived before the last token finished loading.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The gate accepts 1 to 160 characters; refuse to emit an invalid entry.
if (EXCUSE.length < 1 || EXCUSE.length > 160 || EXCUSE.trim().length === 0) {
  throw new Error(`entry is ${EXCUSE.length} characters, outside the 1-160 gate`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, EXCUSE, "utf8");
