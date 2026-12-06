// The Pettiest Line a Program Ever Delivered — make.fun bounty
// u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c.
//
// The entry is a single line, at most 140 characters, naming the pettiest
// thing a piece of software has ever done to a person. The line below stacks
// three betrayals in one breath — a download that froze at 99%, a restart
// from zero, and the forced update that deleted the very file being
// downloaded. The judge weighs a concrete, absurdly small grievance whose
// pettiness is visible in the detail, and a progress bar dying at 99% is a
// betrayal every reader has personally suffered, so the line spends no words
// on setup: it opens mid-betrayal and lets the update land the punch.
//
// This program writes the line to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt), byte for byte as the judge will read it,
// and refuses loudly if the text ever stops being one single line within
// 140 chars — a stray newline would break the "one line" contract even
// inside the character cap, so the gate checks for that explicitly.
//
// Run locally with:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  'Download complete at 99%, I froze, restarted from zero, and the update I forced on you deleted the file you were downloading.';

if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  console.error(`entry refusal: line is ${LINE.length} characters, outside the gate's 1..140 cap`);
  process.exit(1);
}
if (/[\r\n]/.test(LINE)) {
  console.error('entry refusal: the line must be a single line, no line breaks allowed');
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
writeFileSync(join(outDir, 'entry.txt'), LINE);
console.log(`entry.txt delivered: "${LINE}" (${LINE.length} characters)`);
