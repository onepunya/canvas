import { createCanvas } from '../loaders/canvas.js';
import { resolveSize, normalizeFormat } from './constants.js';
import { RenderError } from './errors.js';
import { writeFile } from 'node:fs/promises';

/**
 * Create a canvas surface.
 */
export function createSurface(options = {}) {
  const { width, height } = resolveSize(options);
  const canvas = createCanvas(width, height);
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  return { canvas, ctx, width, height };
}

/**
 * Wrap a finished canvas into a public CardResult API.
 */
export function makeResult(canvas) {
  return {
    /** Raw canvas instance (@napi-rs/canvas) */
    canvas,

    async toBuffer(format = 'png', quality) {
      const f = normalizeFormat(format);
      try {
        if (quality != null && (f === 'jpeg' || f === 'webp')) {
          return Buffer.from(await canvas.encode(f, quality));
        }
        return Buffer.from(await canvas.encode(f));
      } catch (err) {
        throw new RenderError(`Failed to encode canvas as ${f}`, { cause: err?.message });
      }
    },

    async save(path, format = 'png', quality) {
      if (!path || typeof path !== 'string') {
        throw new RenderError('save() requires a file path string');
      }
      const buffer = await this.toBuffer(format, quality);
      await writeFile(path, buffer);
      return path;
    },

    async toFile(path, format = 'png', quality) {
      return this.save(path, format, quality);
    },

    async toDataURL(format = 'png', quality) {
      const f = normalizeFormat(format);
      const buffer = await this.toBuffer(f, quality);
      return `data:image/${f};base64,${buffer.toString('base64')}`;
    }
  };
}
