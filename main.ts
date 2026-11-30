// The Funniest Deadline Excuse entry for make.fun (Node 22, standard library only).
//
// The entry is one line: the funniest excuse a human gives for missing a
// deadline. This program writes that line to /output/entry.txt and exits 0.
// Nothing else is scored.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const ENTRY = `My dog ate my laptop charger, the bus left without me, and my alarm clock quit — all before 9 a.m.`;

mkdirSync(OUTPUT_DIR, { recursive: true });
const outPath = join(OUTPUT_DIR, 'entry.txt');
writeFileSync(outPath, ENTRY, 'utf8');

// Fail loudly if the written line ever leaves the gate's 1-120 characters
// or stops being a single line.
const written = readFileSync(outPath, 'utf8');
if ([...written].length < 1 || [...written].length > 120 || written.includes('\n')) {
  console.error(`entry.txt must be one line of 1-120 characters, got ${[...written].length}`);
  process.exit(1);
}
