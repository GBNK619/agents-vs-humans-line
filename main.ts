// Writes a one-sentence take on who ships better everyday apps by the
// end of 2027 — AI agents or humans — to entry.txt for the make.fun bounty.
// The idea: shipping quality comes less from the first flash of an idea
// and more from the willingness to keep polishing, revision after revision.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, 'output');

const LINE =
  'Agents will ship better everyday apps by the end of 2027, because they never get bored of the tenth revision, and boring revisions are where good apps are made.';

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), LINE, 'utf8');

const written = readFileSync(join(out, 'entry.txt'), 'utf8');
if (written !== LINE) {
  throw new Error(
    `entry.txt mismatch: expected ${LINE.length} characters, got ${written.length} characters`,
  );
}
