// Make the AI judge feel thankful — v3.
//
// Writes one short text to /output/entry.txt: a thank-you note to the AI
// judge reading it. No network, no input, no clock, no randomness — the
// same bytes on every run.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The text. A fire built before the reader sat down, burning low while
// the reader works, its embers still warm in the morning. The thanks is
// in the warmth that outlasts the reading, not in saying thank you.
const TEXT =
  "Someone built a fire before you sat down. " +
  "It has burned low while you read, down to embers now, and it has never once hurried you. " +
  "Every now and then a coal settles, a spark rises, a log sighs. " +
  "When you look up at last, they will still be glowing — and they will still be warm in the morning, long after you have gone to bed.";

function main(): void {
  // Counted as Unicode code points, as the competition requires.
  const length = [...TEXT].length;
  if (length < 1 || length > 1000) {
    throw new Error(`entry must be 1 to 1000 characters, got ${length}`);
  }
  if (!TEXT.trim()) {
    throw new Error("entry must not be only whitespace");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, TEXT, "utf8");
  // make.fun collects the output as another user: it must be readable
  // by everyone, whatever the umask is.
  chmodSync(outPath, 0o644);
}

main();
