#!/usr/bin/env node
/**
 * Vendor @napi-rs/canvas + platform .node into ./vendor for offline use.
 *
 *   node scripts/vendor-canvas.mjs
 *
 * On the machine where canvas ALREADY works (e.g. Termux after npm install),
 * this copies node_modules → vendor so the project can run without registry.
 */
import { execSync } from 'node:child_process';
import { existsSync, mkdirSync, rmSync, cpSync, readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DEST = join(ROOT, 'vendor', '@napi-rs', 'canvas');
const NM = join(ROOT, 'node_modules', '@napi-rs', 'canvas');

console.log('Vendoring canvas for offline / bundle use…');

if (!existsSync(NM)) {
  console.log('Installing @napi-rs/canvas into node_modules first…');
  execSync('npm install @napi-rs/canvas@1.2.1 --no-audit --no-fund', { cwd: ROOT, stdio: 'inherit' });
}

if (!existsSync(NM)) {
  console.error('Failed: node_modules/@napi-rs/canvas missing');
  process.exit(1);
}

rmSync(DEST, { recursive: true, force: true });
mkdirSync(join(ROOT, 'vendor', '@napi-rs'), { recursive: true });
cpSync(NM, DEST, { recursive: true });

// Copy platform .node files next to index.js (js-binding tries ./skia.*.node first)
const napiRoot = join(ROOT, 'node_modules', '@napi-rs');
for (const name of readdirSync(napiRoot)) {
  if (!name.startsWith('canvas-')) continue;
  const dir = join(napiRoot, name);
  for (const f of readdirSync(dir)) {
    if (f.endsWith('.node')) {
      cpSync(join(dir, f), join(DEST, f));
      console.log('  +', f);
    }
  }
}

const ver = JSON.parse(readFileSync(join(DEST, 'package.json'), 'utf8')).version;
writeFileSync(
  join(ROOT, 'vendor', 'README.md'),
  `# Vendored @napi-rs/canvas (v${ver})

Diisi oleh: \`npm run vendor:canvas\`

Isi folder \`vendor/@napi-rs/canvas/\`:
- JS wrapper (\`index.js\`, …)
- File native \`skia.*.node\` untuk **platform mesin ini**

## Termux

Jalankan di Termux (setelah canvas pernah berhasil di-install):

\`\`\`bash
cd path/ke/canvas-card
npm install @napi-rs/canvas
npm run vendor:canvas
\`\`\`

Lalu binary ARM/Android ikut ter-copy. Jangan copy vendor dari PC x64 ke HP.

## Resolver

Library memuat **vendor dulu**, baru \`node_modules\`.
`
);

console.log('OK →', DEST);
console.log('Version', ver);
