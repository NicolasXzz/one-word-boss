// One Word for the Boss — make.fun bounty u-swift-badger-44-one-word-for-the-boss-6b48c735.
// One word describing the boss: Ghostboss — the boss who is never there.
// A single vivid label: funny on its own, true of the absent boss in any
// industry, and fresh next to the clichés everyone reaches for first.
// 9 characters, inside the 1–30 gate.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const WORD = "Ghostboss";

const OUT_PATH = "output/entry.txt";

// The gate allows 1–30 characters; refuse to write anything outside it.
if ([...WORD].length < 1 || [...WORD].length > 30) {
  throw new Error(`boss word is ${[...WORD].length} chars, outside the 1–30 gate`);
}

function writeEntry(word: string): string {
  mkdirSync("output", { recursive: true });
  writeFileSync(OUT_PATH, word + "\n", "utf8");
  return readFileSync(OUT_PATH, "utf8").trimEnd();
}

const written = writeEntry(WORD);
if (written !== WORD) {
  throw new Error("entry.txt does not match the boss word");
}
