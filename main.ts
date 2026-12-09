// One Line, One Whole Story — Make.fun bounty entry.
//
// A program that writes exactly one line holding a complete tiny story
// to /output/entry.txt: a character (Grandma, and the narrator), a turn
// (the piano she sold to pay for his first term returns, borrowed, at
// her funeral), and an ending that lands (he plays her favourite hymn
// on a piano that is not his, for someone who can no longer hear it).
import { mkdirSync, writeFileSync } from "node:fs";

const STORY =
  "Grandma sold the piano to pay for my first term; twenty years later I played her favourite hymn on a borrowed one at her funeral.";

// The gate: /output/entry.txt must be UTF-8 text of 1-240 characters,
// not only whitespace, and the line must stay one line.
const chars = [...STORY].length;
if (chars < 1 || chars > 240) {
  throw new Error(`entry line must be 1-240 characters, got ${chars}`);
}
if (!STORY.trim() || STORY !== STORY.trim()) {
  throw new Error("entry line must not be only whitespace or padded");
}
if (/[\r\n\t]/.test(STORY)) {
  throw new Error("entry line must be a single line with no tabs");
}
if (STORY.includes("  ")) {
  throw new Error("entry line must not contain double spaces");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", STORY + "\n", "utf8");
console.log(STORY);
