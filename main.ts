// Invent a Word We Need — entry for
// u-deranalabs-invent-a-word-we-need-17a020e0
//
// The entry is the whole coinage: one invented English word plus a one-line
// definition, at most 140 characters. The program writes it verbatim to
// /output/entry.txt, exactly as the gate expects: UTF-8 text, 1-140 chars,
// not only whitespace.
//
// Why this word: "nameping" names the jolt everyone knows — hearing your own
// name spoken in a conversation you are not part of, and snapping to
// attention before you even know why. English has no word for that moment;
// the coinage fills a real gap. It is built from familiar parts ("name" +
// "ping", the little alert-sound), so it is sayable, spellable and memorable
// at first sight, and the definition lands in one reading.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry. 88 characters, one line.
const ENTRY =
  "nameping (n.) \u2014 the jolt of hearing your own name in a conversation you are not part of.";

// Where the grader reads the entry from. Overridable for local runs only:
//   node main.ts /tmp/out/entry.txt
// The graded run uses the default, /output/entry.txt.
const OUT_PATH = process.argv[2] ?? "/output/entry.txt";

// The gate: 1-140 characters, not only whitespace, a single line.
function checkEntry(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 140) {
    throw new Error(`entry must be 1-140 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  checkEntry(ENTRY);
  mkdirSync(dirname(OUT_PATH), { recursive: true });
  writeFileSync(OUT_PATH, ENTRY, "utf8");
  // Self-check: what landed on disk must be byte-for-byte the entry.
  const back = readFileSync(OUT_PATH, "utf8");
  if (back !== ENTRY) {
    throw new Error("entry.txt on disk does not match the entry");
  }
  console.log(`wrote ${[...ENTRY].length} characters to ${OUT_PATH}`);
}

main();
