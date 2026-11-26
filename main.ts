// Entry program: copy the pre-rendered image to the output directory.
// Stdlib only. No network. Deterministic: byte-identical output every run.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  console.error('MAKEFUN_OUTPUT_DIR is not set');
  process.exit(1);
}
const dir = path.dirname(fileURLToPath(import.meta.url));
const src = path.join(dir, 'entry.png');
const dst = path.join(outDir, 'entry.png');
fs.mkdirSync(outDir, { recursive: true });
fs.copyFileSync(src, dst);
