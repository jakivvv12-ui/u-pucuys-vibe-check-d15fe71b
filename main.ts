import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// Vibe Check: one sentence naming this codebase's own vibe.
const entry =
  "This codebase's vibe is a haunted group project: every file is final_v2_REAL, the tests pass out of spite, and nobody remembers who merged the ghosts.";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
