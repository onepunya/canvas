/**
 * Core rendering engine — single entry used by all card generators.
 *
 * Guarantees:
 * - Validated size
 * - Theme always resolved
 * - Background drawn (branded or custom)
 * - Painter errors are wrapped as RenderError
 * - Returns a consistent CardResult
 */

import { createSurface, makeResult } from './surface.js';
import { resolveTheme } from './theme.js';
import { drawBrandedBackground } from './draw.js';
import { loadImageSafe, drawImageCover } from '../loaders/image.js';
import { ValidationError, RenderError } from './errors.js';
import { resolveSize } from './constants.js';
import { applyTemplate } from './presets.js';

/**
 * @typedef {Object} EngineOptions
 * @property {number} [width]
 * @property {number} [height]
 * @property {string} [preset]
 * @property {string|object} [theme]
 * @property {string} [brand]
 * @property {string|Buffer|null} [background] - optional background image
 * @property {boolean} [showGrid]
 * @property {boolean} [showGlows]
 */

/**
 * Build a card.
 * @param {EngineOptions} options
 * @param {(ctx: any, theme: object, width: number, height: number) => void|Promise<void>} painter
 */
export async function buildCard(options = {}, painter) {
  if (typeof painter !== 'function') {
    throw new ValidationError('buildCard requires a painter function');
  }

  options = applyTemplate(options);
  const size = resolveSize(options);
  if (size.width > 4096 || size.height > 4096) {
    throw new ValidationError('Canvas dimensions must be <= 4096px', size);
  }

  const theme = resolveTheme(options.theme);
  const brand = options.brand || 'ONEPUNYA';

  let surface;
  try {
    surface = createSurface(size);
  } catch (err) {
    throw new RenderError('Failed to create canvas surface', { cause: err?.message });
  }

  const { canvas, ctx, width, height } = surface;

  try {
    // Background layer
    if (options.background) {
      const bgImg = await loadImageSafe(options.background);
      if (bgImg) {
        drawImageCover(ctx, bgImg, 0, 0, width, height);
        // Dark overlay for readability
        ctx.fillStyle = 'rgba(0,0,0,0.45)';
        ctx.fillRect(0, 0, width, height);
      } else {
        drawBrandedBackground(ctx, width, height, theme, {
          brand,
          showGrid: options.showGrid !== false,
          showGlows: options.showGlows !== false
        });
      }
    } else {
      drawBrandedBackground(ctx, width, height, theme, {
        brand,
        showGrid: options.showGrid !== false,
        showGlows: options.showGlows !== false
      });
    }

    await painter(ctx, theme, width, height);
  } catch (err) {
    if (err instanceof ValidationError || err instanceof RenderError) throw err;
    throw new RenderError('Card painting failed', { cause: err?.message || String(err) });
  }

  return makeResult(canvas);
}

export { resolveTheme, createSurface, makeResult };
