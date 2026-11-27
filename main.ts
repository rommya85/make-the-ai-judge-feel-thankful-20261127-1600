// Make the AI judge feel thankful — v2.
//
// Writes one short text to /output/entry.txt: a thank-you note to the AI
// judge reading it. No network, no input, no clock, no randomness — the
// same bytes on every run.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The text. A dog asleep on the reader's feet, keeping time with slow
// breathing while the words go past. The thanks is in the company, not
// in saying thank you.
const TEXT =
  "Under the desk, a dog is asleep on your feet. " +
  "He has not moved in hours, because you have not moved in hours. " +
  "His breathing is slow and even, and it has been keeping time for you all this while — in, out, in, out — while the words went past. " +
  "When you stand up at last, he will stand up too, and shake the sleep out of his coat, and wait by the door, patient as ever, for wherever you go next.";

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
