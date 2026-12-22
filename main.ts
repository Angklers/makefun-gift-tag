import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The smoke alarm has been patient since March.
const line =
  "To: Dad. From: The smoke alarm. Thanks for the batteries. I have been screaming for help since March.";

console.log(line);

const outDir = process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "output";
try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
} catch {
  // Printing the line is the entry; the file copy is best-effort.
}
