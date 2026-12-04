import { fontString } from '../loaders/font.js';
import { loadImageSafe, drawImageCover } from '../loaders/image.js';

/**
 * Low-level drawing primitives used by cards & components.
 */

export function roundedRect(ctx, x, y, w, h, r, fill, stroke, lineWidth = 2) {
  const radius = Math.max(0, Math.min(r ?? 0, Math.min(w, h) / 2));
  ctx.beginPath();
  if (typeof ctx.roundRect === 'function') {
    ctx.roundRect(x, y, w, h, radius);
  } else {
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + w, y, x + w, y + h, radius);
    ctx.arcTo(x + w, y + h, x, y + h, radius);
    ctx.arcTo(x, y + h, x, y, radius);
    ctx.arcTo(x, y, x + w, y, radius);
    ctx.closePath();
  }
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
  }
}

export function linearGradient(ctx, x, y, w, h, colorA, colorB, horizontal = true) {
  const g = horizontal
    ? ctx.createLinearGradient(x, y, x + w, y)
    : ctx.createLinearGradient(x, y, x, y + h);
  g.addColorStop(0, colorA);
  g.addColorStop(1, colorB);
  return g;
}

export function radialGlow(ctx, cx, cy, innerR, outerR, color, alphaHex = '40') {
  const g = ctx.createRadialGradient(cx, cy, innerR, cx, cy, outerR);
  const c = color.length === 7 ? color + alphaHex : color;
  g.addColorStop(0, c);
  g.addColorStop(1, color.length === 7 ? color + '00' : 'transparent');
  return g;
}

export function text(ctx, value, x, y, {
  size = 28,
  color = '#ffffff',
  weight = '600',
  align = 'left',
  baseline = 'alphabetic',
  family
} = {}) {
  ctx.fillStyle = color;
  ctx.font = fontString(size, weight, family);
  ctx.textAlign = align;
  ctx.textBaseline = baseline;
  ctx.fillText(String(value ?? ''), x, y);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
}

export function fitText(ctx, value, x, y, maxWidth, {
  size = 32,
  minSize = 16,
  color = '#ffffff',
  weight = '700',
  align = 'left',
  family
} = {}) {
  let s = size;
  const str = String(value ?? '');
  ctx.font = fontString(s, weight, family);
  while (ctx.measureText(str).width > maxWidth && s > minSize) {
    s -= 1;
    ctx.font = fontString(s, weight, family);
  }
  text(ctx, str, x, y, { size: s, color, weight, align, family });
  return s;
}

/**
 * Classic circle avatar (kept for backward compatibility).
 * Prefer components/avatar drawMaskedAvatar for new code.
 */
export async function drawAvatar(ctx, source, x, y, size, {
  borderColor = '#72e5ff',
  borderWidth = 5,
  placeholderBg = '#293754',
  placeholderText = '👤'
} = {}) {
  // support old positional borderColor string
  if (typeof arguments[5] === 'string') {
    borderColor = arguments[5];
  }
  const r = size / 2;
  const cx = x + r;
  const cy = y + r;

  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.closePath();
  ctx.clip();

  const img = await loadImageSafe(source);
  if (img) {
    drawImageCover(ctx, img, x, y, size, size);
  } else {
    ctx.fillStyle = placeholderBg;
    ctx.fillRect(x, y, size, size);
    text(ctx, placeholderText, cx, cy + size * 0.12, {
      size: size * 0.42,
      color: '#ffffff',
      weight: '400',
      align: 'center'
    });
  }
  ctx.restore();

  if (borderWidth > 0) {
    ctx.beginPath();
    ctx.arc(cx, cy, r + borderWidth * 0.35, 0, Math.PI * 2);
    ctx.strokeStyle = borderColor;
    ctx.lineWidth = borderWidth;
    ctx.stroke();
  }
}

export function progressBar(ctx, x, y, w, h, value, max, theme, {
  trackColor = '#ffffff18',
  radius
} = {}) {
  const r = radius ?? h / 2;
  roundedRect(ctx, x, y, w, h, r, trackColor);
  const ratio = Math.max(0, Math.min(1, Number(max) > 0 ? Number(value) / Number(max) : 0));
  if (ratio <= 0) return ratio;
  const fillW = Math.max(h, w * ratio);
  const fill = linearGradient(ctx, x, y, w, h, theme.accent, theme.accent2);
  roundedRect(ctx, x, y, fillW, h, r, fill);
  return ratio;
}

export function statChip(ctx, label, value, x, y, theme, {
  width = 210,
  height = 92
} = {}) {
  roundedRect(ctx, x, y, width, height, 18, '#ffffff0b', '#ffffff18');
  text(ctx, String(label).toUpperCase(), x + 18, y + 30, {
    size: 14,
    color: theme.muted,
    weight: '700'
  });
  fitText(ctx, value, x + 18, y + 68, width - 36, {
    size: 27,
    color: theme.text,
    weight: '700'
  });
}

/**
 * Default branded background used by most cards.
 */
export function drawBrandedBackground(ctx, width, height, theme, {
  brand = 'ONEPUNYA',
  showGrid = true,
  showGlows = true
} = {}) {
  ctx.fillStyle = theme.bg;
  ctx.fillRect(0, 0, width, height);

  if (showGlows) {
    const g1 = radialGlow(ctx, width * 0.82, height * 0.12, 5, width * 0.7, theme.accent, '38');
    ctx.fillStyle = g1;
    ctx.fillRect(0, 0, width, height);

    const g2 = radialGlow(ctx, width * 0.08, height * 0.95, 5, width * 0.55, theme.accent2, '30');
    ctx.fillStyle = g2;
    ctx.fillRect(0, 0, width, height);
  }

  if (showGrid) {
    ctx.save();
    ctx.globalAlpha = 0.13;
    ctx.strokeStyle = theme.accent;
    ctx.lineWidth = 1;
    for (let x = -height; x < width; x += 42) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + height, height);
      ctx.stroke();
    }
    ctx.restore();
  }

  // Brand footer
  ctx.fillStyle = theme.muted;
  ctx.font = fontString(18, '700');
  ctx.fillText(String(brand).toUpperCase(), 58, height - 34);
  ctx.fillStyle = theme.accent;
  ctx.fillRect(58, height - 62, 44, 3);
}
