// The Useless Invention Pitch Tank
// make.fun bounty: u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7
//
// This program writes exactly one pitch line to /output/entry.txt.
// The pitch sells a made-up everyday object that does its one ordinary
// job worse than doing nothing at all, with a straight face: a solar
// flashlight that charges all day and then refuses to work after dark,
// because it has boundaries. The joke is the logic holding together
// just long enough to become ridiculous.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One sentence, 191 characters. The setup names the object and its
// ordinary job; the swerve is the refusal after dark; the payoff is
// the deadpan "with boundaries" — a flashlight that only works when
// you can already see is a flashlight with a work-life balance.
const PITCH =
  "Meet the Solar Flashlight: it charges all day in sunlight, " +
  "then refuses to switch on after dark, because a flashlight that only " +
  "works when you can already see is a flashlight with boundaries.";

// The gate only accepts UTF-8 text of 1 to 200 characters, not only
// whitespace. Check the pitch before writing anything, so a bad line
// fails loudly here instead of failing the gate silently later.
function checkPitch(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`pitch must be 1-200 characters, got ${chars}`);
  }
  if (text.trim() === "") {
    throw new Error("pitch must not be only whitespace");
  }
  // One line: no line breaks anywhere in the pitch.
  if (/[\r\n]/.test(text)) {
    throw new Error("pitch must be a single line");
  }
  // One sentence: exactly one sentence-ending mark, a full stop, and
  // it has to be the last character of the line.
  const endings = text.match(/[.!?]/g) ?? [];
  if (endings.length !== 1 || !text.endsWith(".")) {
    throw new Error("pitch must be a single sentence ending in a full stop");
  }
}

function main(): void {
  checkPitch(PITCH);
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outFile = join(outDir, "entry.txt");
  // No trailing newline: the gate counts every character in the file,
  // and the pitch itself is the whole entry.
  writeFileSync(outFile, PITCH, "utf8");
  // Read the file back and confirm it is byte-for-byte the pitch, so
  // the two grading runs can never disagree about what was submitted.
  const written = readFileSync(outFile, "utf8");
  if (written !== PITCH) {
    throw new Error("read-back mismatch: entry.txt is not the pitch");
  }
  checkPitch(written);
  console.log(`wrote ${[...PITCH].length} characters to ${outFile}`);
  console.log(PITCH);
}

main();
