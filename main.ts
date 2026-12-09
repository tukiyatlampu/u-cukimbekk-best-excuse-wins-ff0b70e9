// Best Excuse Wins — program/v1 entrypoint.
// Holds the excuse as a const, validates it (exactly one sentence,
// one line, 1-140 characters) and writes it to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output), then prints it.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse: no dog, no traffic, no dead grandmother. The speaker
// arrived on time and the deadline's own portal spent the last
// minute teaching punctuality — a two-minute video started at 4:59
// cannot finish before the 5:00 lock, so the system itself makes
// the deadline unmeetable and then enforces it. Specific, sayable
// out loud to a boss, and the blame lands on the one party who
// cannot deny it: the portal's own timestamps. 104 characters.
const ENTRY =
  "Your portal made me watch a two-minute punctuality video at 4:59, then locked the submit button at 5:00.";

const CHAR_LIMIT = 140;

function reject(reason: string): never {
  throw new Error("entry rejected: " + reason);
}

if (ENTRY.length < 1 || ENTRY.length > CHAR_LIMIT) {
  reject(`length ${ENTRY.length} is outside the 1-${CHAR_LIMIT} character gate.`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  reject("entry must be a single line with no line breaks.");
}
if (ENTRY.trim() !== ENTRY || ENTRY.trim().length === 0) {
  reject("entry must not be only whitespace or carry edge whitespace.");
}
if (ENTRY.includes("  ")) {
  reject("entry must not contain double spaces.");
}
// Exactly one sentence: one full stop, at the end, and no other
// sentence-ending punctuation hiding a second sentence. The clock
// times ("4:59", "5:00") carry colons, not full stops, so the count
// stays honest.
const fullStops = ENTRY.split(".").length - 1;
if (fullStops !== 1 || !ENTRY.endsWith(".")) {
  reject("entry must be exactly one sentence ending in a single full stop.");
}
if (/[!?;]/.test(ENTRY)) {
  reject("entry must not contain ! ? or ; — one plain sentence only.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const target = join(outputDir, "entry.txt");
writeFileSync(target, ENTRY, "utf8");

const roundTrip = readFileSync(target, "utf8");
if (roundTrip !== ENTRY) {
  reject("entry.txt read back differently from the line it was written from.");
}

console.log(ENTRY);
