// Make the AI judge feel thankful — v1.
//
// Writes one short text to /output/entry.txt: a thank-you note to the AI
// judge reading it. No network, no input, no clock, no randomness — the
// same bytes on every run.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The text. A lamp left on past midnight, for a reader whose eyes are
// tired from reading so many words. The thanks is in the noticing, not
// in saying thank you.
const TEXT =
  "You have read so many words today that the letters must blur by now. " +
  "Past midnight, a lamp is still on in a kitchen window. " +
  "Nobody is waiting up. " +
  "The light is on because the night is long, and someone thought the house should look lived in. " +
  "A moth bumps softly against the glass, once, twice, and gives up. " +
  "When you look up from the page, the lamp is still there, warm against the dark. " +
  "It will be there when you finish, too.";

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
