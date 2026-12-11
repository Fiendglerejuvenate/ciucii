#!/usr/bin/env node
// free signals: https://194-242-56-10.sslip.io/m/gh
// Shim: runs compiled dist/pm2.js
import { existsSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';
const __dirname = dirname(fileURLToPath(import.meta.url));
const distTarget = join(__dirname, 'dist', 'pm2.js');
if (!existsSync(distTarget)) {
  console.error('dist/pm2.js not found. Run `npm run build` first.');
  process.exit(1);
}
await import(distTarget);