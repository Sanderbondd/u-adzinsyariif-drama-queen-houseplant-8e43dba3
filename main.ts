// Entry for "Drama Queen Houseplant"
// (make.fun bounty u-adzinsyariif-drama-queen-houseplant-8e43dba3)
//
// Writes the neglected houseplant's single most dramatic line — 131
// characters — to $MAKEFUN_OUTPUT_DIR/entry.txt, or /output/entry.txt when
// the variable is unset. Node 22, standard library only, no network.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "You call me a drama queen? I have been dying quietly for three weeks while you watered the plastic plant \u2014 the one that cannot die.";

// Usage: node main.ts [--help]
// Writes the one-line complaint to $MAKEFUN_OUTPUT_DIR/entry.txt
// (or /output/entry.txt when the variable is unset).
if (process.argv.includes("--help")) {
  console.log("Usage: node main.ts [--help]");
  console.log(
    "Writes the one-line houseplant complaint to " +
      "$MAKEFUN_OUTPUT_DIR/entry.txt (or /output/entry.txt).",
  );
  process.exit(0);
}

// The brief's gate: the entry line must be 1-140 characters. Fail loudly
// instead of silently writing an entry that cannot pass.
if (ENTRY.length < 1 || ENTRY.length > 140) {
  console.error(
    `error: entry line must be 1-140 characters, got ${ENTRY.length}`,
  );
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Post-write verification: read the file back and confirm it is exactly
// the entry line and still inside the 1-140 character gate. A corrupted
// or out-of-gate write must fail loudly instead of shipping silently.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY) {
  console.error("error: entry.txt does not match the entry line");
  process.exit(1);
}
if (written.length < 1 || written.length > 140) {
  console.error(
    `error: written entry must be 1-140 characters, got ${written.length}`,
  );
  process.exit(1);
}
console.log(`verified: entry.txt (${written.length} chars) matches the entry line`);
