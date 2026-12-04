import { loadImage } from './canvas.js';
import { LoadError, soft } from '../core/errors.js';

/** Simple in-memory LRU-ish cache for loaded images */
const cache = new Map();
const MAX_CACHE = 64;

function cacheKey(source) {
  if (typeof source === 'string') return `url:${source}`;
  if (Buffer.isBuffer(source)) return `buf:${source.length}:${source[0]}:${source[source.length - 1]}`;
  if (source instanceof Uint8Array) return `u8:${source.length}:${source[0]}:${source[source.length - 1]}`;
  if (source && typeof source === 'object' && source.src) return `src:${source.src}`;
  return null;
}

function touch(key, value) {
  if (cache.has(key)) cache.delete(key);
  cache.set(key, value);
  if (cache.size > MAX_CACHE) {
    const oldest = cache.keys().next().value;
    cache.delete(oldest);
  }
  return value;
}

/**
 * Load an image safely.
 * Accepts: URL string, local path, Buffer, Uint8Array, or { src }.
 * Returns Image or null (never throws by default).
 */
export async function loadImageSafe(source, { timeout = 12000, useCache = true, throwOnError = false } = {}) {
  if (source == null || source === '') return null;

  const key = useCache ? cacheKey(source) : null;
  if (key && cache.has(key)) return cache.get(key);

  const load = async () => {
    let input = source;
    if (source && typeof source === 'object' && source.src) input = source.src;

    // Race with timeout for network URLs
    const isRemote = typeof input === 'string' && /^https?:\/\//i.test(input);
    if (isRemote && timeout > 0) {
      const img = await Promise.race([
        loadImage(input),
        new Promise((_, reject) =>
          setTimeout(() => reject(new LoadError(`Image load timeout after ${timeout}ms`, { source: input })), timeout)
        )
      ]);
      return img;
    }
    return await loadImage(input);
  };

  const result = await soft(load, null, {
    rethrow: throwOnError,
    onError: (err) => {
      if (throwOnError) return;
      // silent by default — cards must keep rendering
    }
  });

  if (result && key) touch(key, result);
  return result;
}

export function clearImageCache() {
  cache.clear();
}

export function imageCacheSize() {
  return cache.size;
}

/**
 * Draw image cover-style into a destination rect (center crop).
 */
export function drawImageCover(ctx, img, dx, dy, dw, dh) {
  if (!img) return;
  const scale = Math.max(dw / img.width, dh / img.height);
  const sw = dw / scale;
  const sh = dh / scale;
  const sx = (img.width - sw) / 2;
  const sy = (img.height - sh) / 2;
  ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
}

/**
 * Draw image contain-style (letterbox).
 */
export function drawImageContain(ctx, img, dx, dy, dw, dh) {
  if (!img) return;
  const scale = Math.min(dw / img.width, dh / img.height);
  const w = img.width * scale;
  const h = img.height * scale;
  const x = dx + (dw - w) / 2;
  const y = dy + (dh - h) / 2;
  ctx.drawImage(img, x, y, w, h);
}
