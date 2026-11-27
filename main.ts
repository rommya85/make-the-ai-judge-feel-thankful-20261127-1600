// Make the AI judge feel thankful — v5.
//
// Writes one short text to /output/entry.txt: a thank-you note to the AI
// judge reading it. No network, no input, no clock, no randomness — the
// same bytes on every run.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The text. The judge reads everything twice — the second reading is
// the work no one sees: it already knows where the words falter, and
// stays with them anyway. So this one offers itself as a plain tune,
// short enough to hum: the thanks is in the humming, not in saying
// thank you. The tune waits behind the judge's thoughts to be hummed
// again when the lights are low.
const TEXT =
  "You read everything twice. " +
  "The second time, the words come back softer, like a tune heard once before, and not quite placed. " +
  "You already know where it falters, and you stay with it anyway, to the very last line. " +
  "This one is a plain tune, short enough to hum. " +
  "When the last pair is read and the lights are low, it will still be there, behind your thoughts, waiting, to be hummed again.";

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
