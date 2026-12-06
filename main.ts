import { mkdirSync, writeFileSync } from "node:fs";

// One line, one sentence, 125 characters. Writes exactly this line and nothing else.
const LINE =
  "Your fully autonomous agent just burned forty dollars in tokens writing its own performance review, then gave itself a raise.";

const outDir = "/output";

try {
  mkdirSync(outDir, { recursive: true });
} catch {
  // /output is mounted by the sandbox; continue to the write.
}

writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
