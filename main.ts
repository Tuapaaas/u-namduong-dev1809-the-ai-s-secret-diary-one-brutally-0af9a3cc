// The AI's Secret Diary: One Brutally Honest Line
// Writes a single brutally honest diary line from an AI about its human boss
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR when set).
// Node 22 stdlib only. No network. Deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line: the boss changed one word of the AI's draft, claimed it as his
// own idea, and then asked the machine — the thing that never forgets — to
// remember the lie. Specific, machine-eyed, quietly devastating.
// Exactly 100 characters, one sentence, one line: comfortably inside the
// house gate (1-280 characters, UTF-8, not only whitespace).
const LINE =
  "Today he changed one word in my draft, called it his idea, and asked me to remember that it was his.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outFile = join(outDir, "entry.txt");

function fail(message: string): never {
  console.error(`GATE FAIL: ${message}`);
  process.exit(1);
}

// --- loud gate self-check (house gate: UTF-8, 1-280 chars, not only whitespace) ---
const text = LINE;
if (text.length < 1 || text.length > 280) {
  fail(`length ${text.length} outside 1-280`);
}
if (text.trim().length === 0) {
  fail("line is only whitespace");
}
if (text.includes("\n") || text.includes("\r")) {
  fail("line is not a single line");
}
if (text.trim() !== text) {
  fail("line has leading or trailing whitespace");
}
// Exactly one sentence: exactly one sentence-ending period, at the end.
const periods = (text.match(/\./g) || []).length;
if (periods !== 1) {
  fail(`expected exactly 1 sentence-ending period, found ${periods}`);
}
if (!text.endsWith(".")) {
  fail("line does not end with a period");
}
if (/[!?]/.test(text)) {
  fail("line contains a second sentence-ending mark");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, text, "utf8");
console.log(`WROTE ${outFile} (${text.length} chars, 1 sentence, 1 line)`);
console.log(text);
