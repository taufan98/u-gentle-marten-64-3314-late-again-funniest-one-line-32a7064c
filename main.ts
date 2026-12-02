// Late Again: Funniest One-Line Excuse
// make.fun bounty u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c
// Writes one original line (under 160 characters) to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "My smart lock updated overnight and decided I no longer live here, so I spent the morning negotiating with my own front door.";

// Self-check against the published gate: UTF-8 text of 1 to 159
// characters, not only white space, a single line, no trailing newline.
if (ENTRY.length < 1 || ENTRY.length > 159) {
  throw new Error(`Entry is ${ENTRY.length} characters; gate needs 1-159.`);
}
if (ENTRY.trim().length === 0 || ENTRY.includes("\n")) {
  throw new Error("Entry must be one non-blank line.");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to ${join(outDir, "entry.txt")}`);
