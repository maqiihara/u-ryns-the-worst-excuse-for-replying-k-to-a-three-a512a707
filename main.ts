// The Worst Excuse for Replying "k" to a Three-Paragraph Message
// Writes one original one-line excuse to /output/entry.txt.
// Gate: UTF-8 text, 1-280 chars, single line, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I read all three paragraphs twice, felt every word, and then my thumb summarized my entire emotional range as the letter k.";
// 123 chars, one line, inside the 1-280 gate.

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Self-check the sealed gate before writing.
if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(`entry length ${ENTRY.length} outside the 1-280 gate`);
}
if (ENTRY.includes("\n") || ENTRY.trim().length === 0) {
  throw new Error("entry must be a single non-blank line");
}

writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${ENTRY.length}-char entry to ${join(outDir, "entry.txt")}`);
