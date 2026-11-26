// What the Elevator Would Say — main.ts
// Writes one line, in the elevator's own voice, to entry.txt.
//
// The line: the elevator has carried every passenger's weight for years
// and kept the secret from the one machine that would gossip about it —
// the bathroom scale. The joke is the elevator as loyal confidant:
// it knows the number and has never once told.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I've carried your weight for years, and I have never once told your scale.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
const chars = [...LINE].length;

if (chars < 1 || chars > 120) {
  throw new Error(`entry must be 1-120 characters, got ${chars}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, { encoding: "utf8", mode: 0o644 });
chmodSync(`${outDir}/entry.txt`, 0o644);
