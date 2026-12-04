/**
 * GIF animation helpers (@napi-rs/canvas GifEncoder).
 *
 * frames: Array<{
 *   paint: (ctx, theme, width, height) => void|Promise<void>,
 *   delayMs?: number
 * }>
 */
import { createSurface } from '../core/surface.js';
import { resolveTheme } from '../core/theme.js';
import { drawBrandedBackground, text, fitText } from '../core/draw.js';
import { applyTemplate } from '../core/presets.js';
import { resolveSize } from '../core/constants.js';
import { RenderError, ValidationError } from '../core/errors.js';
import { getCanvas } from '../loaders/canvas.js';
import { writeFile } from 'node:fs/promises';
import { panel } from '../components/panel.js';
import { drawMaskedAvatar } from '../components/avatar.js';

function getGifEncoder() {
  return getCanvas().GifEncoder || null;
}

function rgbaFromCtx(ctx, width, height) {
  const imageData = ctx.getImageData(0, 0, width, height);
  // GifEncoder requires Uint8Array, not Uint8ClampedArray
  return new Uint8Array(imageData.data);
}

/**
 * @returns {Promise<{ buffer: Buffer, frameCount: number, toBuffer: Function, save: Function }>}
 */
export async function createAnimatedCard(options = {}, frames = []) {
  if (!Array.isArray(frames) || frames.length === 0) {
    throw new ValidationError('createAnimatedCard requires a non-empty frames array');
  }
  if (frames.length > 60) {
    throw new ValidationError('Maximum 60 frames per GIF');
  }

  const GifEncoder = getGifEncoder();
  if (!GifEncoder) {
    throw new RenderError('GifEncoder not available in this @napi-rs/canvas build');
  }

  options = applyTemplate(options);
  const { width, height } = resolveSize(options);
  const theme = resolveTheme(options.theme);
  const brand = options.brand || 'ONEPUNYA';
  const quality = Math.max(1, Math.min(30, options.gifQuality ?? 10));
  const repeat = options.gifRepeat ?? 0;

  const encoder = new GifEncoder(width, height, { repeat, quality });

  for (const frame of frames) {
    const { ctx } = createSurface({ width, height });
    drawBrandedBackground(ctx, width, height, theme, {
      brand,
      showGrid: options.showGrid !== false,
      showGlows: options.showGlows !== false
    });
    await frame.paint(ctx, theme, width, height);

    const delay = Math.max(20, Math.min(5000, frame.delayMs ?? options.delayMs ?? 100));
    const rgba = rgbaFromCtx(ctx, width, height);
    encoder.addFrame(rgba, width, height, { delay });
  }

  const out = Buffer.from(encoder.finish());
  if (typeof encoder.dispose === 'function') {
    try { encoder.dispose(); } catch { /* ignore */ }
  }

  return {
    buffer: out,
    frameCount: frames.length,
    async toBuffer() {
      return out;
    },
    async save(path) {
      await writeFile(path, out);
      return path;
    }
  };
}

/** Pulse level-up style GIF (6 frames). */
export async function createLevelUpGif(options = {}) {
  const frames = [0, 1, 2, 3, 4, 5].map((i) => ({
    delayMs: options.delayMs ?? 120,
    async paint(c, t, w, h) {
      const pulse = 0.85 + 0.15 * Math.sin((i / 5) * Math.PI);
      panel(c, 58, 58, w - 116, h - 116, {
        radius: t.radius ?? 34,
        fill: '#ffffff0a',
        stroke: '#ffffff24',
        glow: true,
        glowColor: t.accent
      });
      c.save();
      c.globalAlpha = pulse;
      text(c, 'LEVEL UP!', w / 2, 160, {
        size: Math.round(52 + i * 2),
        color: t.accent,
        weight: '900',
        align: 'center'
      });
      c.restore();
      await drawMaskedAvatar(c, options.avatar, 120, 220, 180, {
        mask: options.avatarMask || 'circle',
        borderColor: t.accent,
        glow: true
      });
      fitText(c, options.username || 'Player', 350, 280, 700, {
        size: 42,
        color: t.text,
        weight: '800'
      });
      text(c, `${options.oldLevel ?? 1}  ➜  ${options.newLevel ?? 2}`, 350, 360, {
        size: 36,
        color: t.accent,
        weight: '800'
      });
      text(c, options.message || 'Keep going!', w / 2, 500, {
        size: 20,
        color: t.muted,
        weight: '600',
        align: 'center'
      });
    }
  }));

  return createAnimatedCard({ ...options, theme: options.theme || 'fantasy' }, frames);
}
