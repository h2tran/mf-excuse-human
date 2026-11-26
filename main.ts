import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "Sorry I missed the deadline — I was waiting for you to approve the GitHub device code, and then I waited some more, and then the code expired, and honestly, so did my will to live.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
// Write the entry exactly as-is, no trailing newline.
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
