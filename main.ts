import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "Known issue: wisdom teeth still deploy beyond jaw capacity; rollback requires surgery.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
