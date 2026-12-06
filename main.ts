// One Line, One Excuse — make.fun entry
// Writes a single funny excuse for why a game studio delayed its biggest
// game yet again, to /output/entry.txt (the file the house gate scores).
//
// The sentence: the studio's QA team got emotionally attached to a bug,
// named him Greg, and voted to keep him on the payroll — a studio-statement
// voice quietly falling apart, specific and one absurd step past "more bugs".
//
// Gate self-check: 1-200 chars, exactly one sentence. A sentence-ending
// mark only counts when followed by whitespace or end-of-line, so a domain
// or abbreviation inside the line can never fake a second sentence.

import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "We have delayed the game again because our QA team grew emotionally attached to a bug, named him Greg, and voted to keep him on the payroll.";

const terminators = SENTENCE.match(/[.!?](?:\s|$)/g) ?? [];
if (SENTENCE.length < 1 || SENTENCE.length > 200) {
  throw new Error(`entry is ${SENTENCE.length} chars, must be 1-200`);
}
if (terminators.length !== 1) {
  throw new Error(`entry has ${terminators.length} sentences, must be 1`);
}
if (/\s\s/.test(SENTENCE) || SENTENCE.trim() !== SENTENCE) {
  throw new Error("entry has stray whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");
console.log(SENTENCE);
