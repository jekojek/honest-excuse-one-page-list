// The Honest Excuse: writes one line to /output/entry.txt.
// The excuse: asked for a one-page list, overbuilt it for three days.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const text =
  "Sorry it's late — it's attached. You asked for a one-page list; " +
  'I spent three days giving it a dashboard, two charts and a colour ' +
  'legend, so your page has arrived wearing nine pages of unnecessary confidence.';

// Gate (from the bounty rules): UTF-8 text of 1 to 280 characters,
// not only white space. Fail loudly rather than write an invalid entry.
const chars = [...text].length;
// Revision after kit check: the brief judges one line, so a stray
// newline or control character must fail here, not in the scorer.
if (text.includes('\n') || /[\u0000-\u001f\u007f]/.test(text)) {
  console.error('gate check failed: entry must be one clean line');
  process.exit(1);
}
if (chars < 1 || chars > 280 || text.trim().length === 0) {
  console.error(`gate check failed: ${chars} chars`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, 'entry.txt');
writeFileSync(outPath, text, 'utf8');

// The grader runs the program twice; both runs must write the same bytes.
if (readFileSync(outPath, 'utf8') !== text) {
  console.error('entry.txt write mismatch');
  process.exit(1);
}
console.log(`wrote ${outPath} (${chars} chars, ${Buffer.byteLength(text, 'utf8')} bytes)`);
