// Letter to Your Future Self: One Crypto Lesson — entry for
// make.fun competition u-anhtan7d123-letter-to-your-future-self-one-crypto-99c184bc
//
// Writes ONE short letter (1 to 500 characters) from the writer to
// their own future self about a single crypto lesson to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LETTER =
  "Dear Future Me,\n" +
  "\n" +
  "Remember the night at 2 a.m. when the chart bled red and you sold half your stack at the bottom — not because the coin was dead, but because the fear was loud, and by morning it had bounced back without you. You knew better even then. That panic cost you more than the dip ever did.\n" +
  "\n" +
  "Next time your hands shake, close the app, sleep, and let daylight decide. No selling after midnight — that is the rule now, written in the loss.\n" +
  "\n" +
  "— Me";

// The sealed gate: /output/entry.txt must be UTF-8 text of 1 to 500
// characters, not only white space. Refuse to write an entry that
// would fail it instead of submitting a dead letter.
if (LETTER.length < 1 || LETTER.length > 500) {
  throw new Error(`entry letter is ${LETTER.length} characters, must be 1-500`);
}
if (LETTER.trim().length === 0) {
  throw new Error("entry must not be only white space");
}
// It must read as a letter to the writer's future self, not an essay
// or a list of advice: an address, one remembered moment, and a closing.
if (!LETTER.startsWith("Dear Future Me,")) {
  throw new Error("entry must open by addressing the future self");
}
if (!LETTER.trimEnd().endsWith("— Me")) {
  throw new Error("entry must close as a signed letter");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LETTER, "utf8");
