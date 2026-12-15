// honest-excuse-b22 — entry for the make.fun bounty "The Honest Excuse".
//
// The program writes one line to /output/entry.txt: the excuse you give
// your boss for missing a deadline, honest enough that it might work.
//
// The confession here is perfectionism with good intentions. The speaker
// did not forget the work or get stuck in traffic; they rewrote the first
// paragraph six times since Monday because sending a sloppy draft felt
// like wasting the boss's time. The care was real, and so was the cost:
// all that polishing ate the deadline. The closing turn swaps one apology
// for another — sorry for the draft became sorry for the date — which is
// exactly the kind of flat, self-aware admission a boss can forgive,
// because the motive was respect and the fault is owned outright.

import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "I rewrote the first paragraph six times since Monday so I wouldn't waste your time on a draft I'd have to apologize for, so now I'm apologizing for the deadline instead.";

// The bounty gate accepts UTF-8 text of 1 to 280 characters, not only
// white space, judged as a single line. Guard the limits here so a
// future edit to the wording can never silently break the entry:
// fail loudly instead of writing a file the gate would refuse.
//
// Count characters as Unicode code points rather than UTF-16 code
// units, so the guard measures the same thing the gate describes even
// if the line ever gains a character outside the basic multilingual
// plane. The white-space check mirrors the gate's own wording: a line
// of spaces and tabs would pass a bare length test yet still be
// refused, so it is rejected here first.
const characterCount = [...excuse].length;
if (characterCount < 1 || characterCount > 280) {
  throw new Error(`excuse must be 1-280 characters, got ${characterCount}`);
}
if (excuse.trim().length === 0) {
  throw new Error("excuse must not be only white space");
}
if (excuse.includes("\n") || excuse.includes("\r")) {
  throw new Error("excuse must be a single line");
}

const outputDir = "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, excuse, "utf8");
const byteCount = Buffer.byteLength(excuse, "utf8");
console.log(
  `wrote ${characterCount} characters (${byteCount} UTF-8 bytes) to ${outputDir}/entry.txt`,
);
