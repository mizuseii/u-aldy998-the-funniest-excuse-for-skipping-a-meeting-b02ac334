// The Funniest Excuse for Skipping a Meeting
// make.fun program/v1 — writes the entry line to /output/entry.txt.
//
// The line: a deadpan, one-sentence excuse. The twist lands in the last
// few words — the pre-meeting about the meeting ran over. It is an excuse
// a real person could actually say, it is surprising, and it is fresh:
// nobody skips a meeting *because* of a meeting about the meeting.
//
// Gate (from the competition rules): /output/entry.txt must be UTF-8
// text of 1 to 140 characters, a single line, not only white space.
// This program enforces those limits itself before writing, so a bad
// line can never reach the gate: it fails loudly instead of submitting
// an invalid entry.

import { mkdirSync, writeFileSync } from "node:fs";

const MAX_CHARS = 140;

const ENTRY =
  "I couldn't make the meeting \u2014 I was stuck in the pre-meeting about the meeting, and it ran over.";

// Guard 1: must be non-blank.
if (ENTRY.trim().length === 0) {
  throw new Error("entry is blank");
}

// Guard 2: must be a single line — no newline or carriage return anywhere.
if (/[\r\n]/.test(ENTRY)) {
  throw new Error("entry must be a single line");
}

// Guard 3: 1–140 characters (counted in characters, not bytes).
const charCount = [...ENTRY].length;
if (charCount < 1 || charCount > MAX_CHARS) {
  throw new Error(`entry is ${charCount} characters, must be 1–${MAX_CHARS}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
