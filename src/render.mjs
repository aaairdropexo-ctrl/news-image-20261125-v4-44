// Render src/page.html to ../entry.png (1024x1024) with the headless shell.
// No npm dependencies: drives the chrome-headless-shell binary directly.
// Usage: node src/render.mjs [out.png]
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = path.dirname(fileURLToPath(import.meta.url));
const html = path.join(dir, 'page.html');
const out = process.argv[2] || path.join(dir, '..', 'entry.png');
const shell = process.env.CHROME_HEADLESS_SHELL ||
  '/home/hatch/.cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell';

execFileSync(shell, [
  '--headless', '--no-sandbox', '--disable-gpu', '--hide-scrollbars',
  '--force-device-scale-factor=1',
  '--window-size=1024,1024',
  `--screenshot=${out}`,
  `file://${html}`,
], { stdio: 'inherit' });
console.log('wrote', out, fs.statSync(out).size, 'bytes');
