/**
 * Visual effects for professional card surfaces.
 * All helpers paint on the given ctx and are side-effect free beyond drawing.
 */

import { roundedRect, linearGradient, radialGlow } from '../core/draw.js';

/**
 * Soft drop shadow behind a rounded rect (simulate with layered fills).
 */
export function softShadow(ctx, x, y, w, h, r, {
  color = '#000000',
  blur = 24,
  offsetY = 10,
  opacity = 0.35
} = {}) {
  const steps = Math.max(4, Math.min(12, Math.round(blur / 4)));
  for (let i = steps; i >= 1; i--) {
    const t = i / steps;
    const spread = blur * t * 0.35;
    const a = Math.round(opacity * (1 - t) * 255)
      .toString(16)
      .padStart(2, '0');
    ctx.fillStyle = color.length === 7 ? color + a : color;
    roundedRect(ctx, x - spread * 0.3, y + offsetY * t, w + spread * 0.6, h + spread * 0.4, r + spread * 0.2, ctx.fillStyle);
  }
}

/**
 * Outer glow ring around a rounded rect.
 */
export function outerGlow(ctx, x, y, w, h, r, color, {
  strength = 0.45,
  spread = 18
} = {}) {
  const steps = 6;
  for (let i = steps; i >= 1; i--) {
    const t = i / steps;
    const s = spread * t;
    const a = Math.round(strength * (1 - t) * 180)
      .toString(16)
      .padStart(2, '0');
    const fill = color.length === 7 ? color + a : color;
    roundedRect(ctx, x - s, y - s, w + s * 2, h + s * 2, r + s * 0.6, fill);
  }
}

/**
 * Inner highlight line (top edge glass reflection).
 */
export function glassHighlight(ctx, x, y, w, h, r, {
  color = '#ffffff',
  opacity = 0.12
} = {}) {
  const a = Math.round(opacity * 255).toString(16).padStart(2, '0');
  const g = ctx.createLinearGradient(x, y, x, y + h * 0.45);
  g.addColorStop(0, color + a);
  g.addColorStop(1, color + '00');
  roundedRect(ctx, x + 1, y + 1, w - 2, h * 0.42, r * 0.9, g);
}

/**
 * Ambient corner glows (accent + accent2).
 */
export function ambientGlows(ctx, width, height, theme, intensity = 1) {
  const a1 = Math.round(0x38 * intensity).toString(16).padStart(2, '0');
  const a2 = Math.round(0x30 * intensity).toString(16).padStart(2, '0');
  const g1 = radialGlow(ctx, width * 0.82, height * 0.12, 5, width * 0.7, theme.accent, a1);
  ctx.fillStyle = g1;
  ctx.fillRect(0, 0, width, height);
  const g2 = radialGlow(ctx, width * 0.08, height * 0.95, 5, width * 0.55, theme.accent2, a2);
  ctx.fillStyle = g2;
  ctx.fillRect(0, 0, width, height);
}

/**
 * Diagonal subtle grid / scan lines.
 */
export function diagonalGrid(ctx, width, height, color, {
  alpha = 0.12,
  step = 42
} = {}) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = color;
  ctx.lineWidth = 1;
  for (let x = -height; x < width; x += step) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x + height, height);
    ctx.stroke();
  }
  ctx.restore();
}

/**
 * Soft radial vignette at edges.
 */
export function vignette(ctx, width, height, {
  color = '#000000',
  strength = 0.35
} = {}) {
  const g = ctx.createRadialGradient(
    width / 2, height / 2, Math.min(width, height) * 0.25,
    width / 2, height / 2, Math.max(width, height) * 0.72
  );
  const a = Math.round(strength * 255).toString(16).padStart(2, '0');
  g.addColorStop(0, color + '00');
  g.addColorStop(1, color + a);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, width, height);
}

/**
 * Progress bar with glow tip.
 */
export function glowingProgress(ctx, x, y, w, h, value, max, theme) {
  const r = h / 2;
  roundedRect(ctx, x, y, w, h, r, '#ffffff14');
  const ratio = Math.max(0, Math.min(1, Number(max) > 0 ? Number(value) / Number(max) : 0));
  if (ratio <= 0) return ratio;
  const fillW = Math.max(h, w * ratio);
  const fill = linearGradient(ctx, x, y, fillW, h, theme.accent, theme.accent2);
  // glow under fill
  outerGlow(ctx, x, y, fillW, h, r, theme.accent, { strength: 0.25, spread: 10 });
  roundedRect(ctx, x, y, fillW, h, r, fill);
  // tip highlight
  if (fillW > h) {
    const tip = ctx.createRadialGradient(x + fillW - h * 0.3, y + h / 2, 0, x + fillW - h * 0.3, y + h / 2, h);
    tip.addColorStop(0, '#ffffff55');
    tip.addColorStop(1, '#ffffff00');
    roundedRect(ctx, x + fillW - h, y, h, h, r, tip);
  }
  return ratio;
}
