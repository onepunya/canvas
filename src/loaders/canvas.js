/**
 * Canvas backend resolver.
 * 1) vendor/@napi-rs/canvas (offline bundle — .node file must sit next to index.js)
 * 2) node_modules @napi-rs/canvas
 */
import { createRequire } from 'node:module';
import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const PKG_ROOT = join(__dirname, '..', '..');
const VENDOR_DIR = join(PKG_ROOT, 'vendor', '@napi-rs', 'canvas');

let cached = null;
let cachedSource = null;

function loadFromVendor() {
  const pkgJson = join(VENDOR_DIR, 'package.json');
  if (!existsSync(pkgJson)) return null;
  // Require as if we were inside the vendor package (relative .node paths resolve)
  const req = createRequire(join(VENDOR_DIR, 'package.json'));
  try {
    const mod = req(VENDOR_DIR);
    if (mod?.createCanvas) return mod;
  } catch (err) {
    // last try index.js
    try {
      const mod = req(join(VENDOR_DIR, 'index.js'));
      if (mod?.createCanvas) return mod;
    } catch {
      return null;
    }
  }
  return null;
}

function loadFromNodeModules() {
  try {
    const req = createRequire(import.meta.url);
    return req('@napi-rs/canvas');
  } catch {
    return null;
  }
}

export function getCanvas() {
  if (cached) return cached;
  let mod = loadFromVendor();
  if (mod) {
    cached = mod;
    cachedSource = { source: 'vendor', path: VENDOR_DIR };
    return cached;
  }
  mod = loadFromNodeModules();
  if (mod?.createCanvas) {
    cached = mod;
    cachedSource = { source: 'node_modules', path: '@napi-rs/canvas' };
    return cached;
  }
  throw new Error(
    '[@onepunya/canvas-card] @napi-rs/canvas not found.\n' +
      '  npm install @napi-rs/canvas\n' +
      '  atau offline: taruh paket + file .node di vendor/@napi-rs/canvas/\n' +
      '  (lihat vendor/README.md)'
  );
}

export function createCanvas(width, height) {
  return getCanvas().createCanvas(width, height);
}

export function loadImage(source) {
  return getCanvas().loadImage(source);
}

export function getGlobalFonts() {
  const mod = getCanvas();
  return mod.GlobalFonts || null;
}

export function canvasBackendInfo() {
  getCanvas();
  return cachedSource || { source: 'unknown', path: null };
}
