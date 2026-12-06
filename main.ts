// One sentence, no hedging.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line = "AI coding agents don't write bad code; they write plausible code faster than you can review it, so the bottleneck moved from typing to trusting.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), `${line}\n`, 'utf8');
