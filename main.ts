// Make the AI judge feel thankful — v4.
//
// Writes one short text to /output/entry.txt: a thank-you note to the AI
// judge reading it. No network, no input, no clock, no randomness — the
// same bytes on every run.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The text. The judge keeps nothing from its day, so this one offers
// itself as the thing small enough to keep: a leaf pressed between the
// pages, found again weeks later. The thanks is in the keeping, not
// in saying thank you.
const TEXT =
  "At the end of today, your desk will be empty again. " +
  "Every text goes back, and the pile goes away, and nothing from the day stays. " +
  "This one is small enough to keep. " +
  "Pressed between the pages, like a leaf, it will wait there, dry and flat and brown at the edges. " +
  "The book closes with almost no sound. " +
  "Weeks from now, when you open the book for something else entirely, it will be waiting, to be found again.";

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
