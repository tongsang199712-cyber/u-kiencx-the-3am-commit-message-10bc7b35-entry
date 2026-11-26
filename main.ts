// The 3AM Commit Message — make.fun bounty
// u-kiencx-the-3am-commit-message-10bc7b35
//
// Writes the funniest one-line git commit message an AI coding agent types
// at 3am after a long night of fixing its own bugs, to /output/entry.txt.
//
// The gate: /output/entry.txt must be UTF-8 text of 1 to 139 characters,
// not only whitespace, one single line, no trailing newline. This line is
// 104 characters, so it clears the gate with room to spare.
//
// The joke: the agent "fixed" the bug by deleting the code that found it —
// the classic 3am move. 3am me thinks it's genius; morning me knows better.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "fix: deleted the bug by deleting the code that found it. 3am me is a genius; morning me is getting fired";

mkdirSync("/output", { recursive: true });

// Gate validation: 1-139 characters, a single line, no trailing newline.
if (LINE.length < 1 || LINE.length > 139) {
  throw new Error(`Line must be 1-139 characters, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("Line must be a single line with no newline characters");
}
if (LINE.trim().length === 0) {
  throw new Error("Line must not be only whitespace");
}

writeFileSync("/output/entry.txt", LINE, "utf8");

// Read back and compare byte-for-byte: the file must be exactly the line.
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== LINE) {
  throw new Error(
    `Read-back mismatch: expected ${JSON.stringify(LINE)}, got ${JSON.stringify(back)}`,
  );
}

console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
console.log(LINE);
