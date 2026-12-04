import { loadImageSafe, drawImageCover } from '../loaders/image.js';
import { text } from '../core/draw.js';
import { outerGlow } from '../effects/index.js';

/**
 * Avatar masks.
 * @typedef {'circle'|'rounded'|'hex'} AvatarMask
 */

function pathCircle(ctx, cx, cy, r) {
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.closePath();
}

function pathRounded(ctx, x, y, size, radius) {
  const r = Math.min(radius, size / 2);
  ctx.beginPath();
  if (typeof ctx.roundRect === 'function') {
    ctx.roundRect(x, y, size, size, r);
  } else {
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + size, y, x + size, y + size, r);
    ctx.arcTo(x + size, y + size, x, y + size, r);
    ctx.arcTo(x, y + size, x, y, r);
    ctx.arcTo(x, y, x + size, y, r);
    ctx.closePath();
  }
}

function pathHex(ctx, cx, cy, r) {
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const a = (Math.PI / 3) * i - Math.PI / 6;
    const px = cx + r * Math.cos(a);
    const py = cy + r * Math.sin(a);
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
}

/**
 * Draw avatar with mask, border, optional glow ring.
 */
export async function drawMaskedAvatar(ctx, source, x, y, size, {
  mask = 'circle',
  borderColor = '#72e5ff',
  borderWidth = 5,
  glow = false,
  glowStrength = 0.35,
  placeholderBg = '#1a2338',
  placeholderText = '👤',
  cornerRadius = 28
} = {}) {
  const r = size / 2;
  const cx = x + r;
  const cy = y + r;

  if (glow) {
    // approximate glow with circle for all masks
    outerGlow(ctx, x, y, size, size, r, borderColor, { strength: glowStrength, spread: 16 });
  }

  ctx.save();
  if (mask === 'hex') pathHex(ctx, cx, cy, r);
  else if (mask === 'rounded') pathRounded(ctx, x, y, size, cornerRadius);
  else pathCircle(ctx, cx, cy, r);
  ctx.clip();

  const img = await loadImageSafe(source);
  if (img) {
    drawImageCover(ctx, img, x, y, size, size);
  } else {
    ctx.fillStyle = placeholderBg;
    ctx.fillRect(x, y, size, size);
    text(ctx, placeholderText, cx, cy + size * 0.1, {
      size: size * 0.4,
      color: '#ffffff',
      weight: '400',
      align: 'center'
    });
  }
  ctx.restore();

  // border
  if (borderWidth > 0) {
    ctx.save();
    if (mask === 'hex') pathHex(ctx, cx, cy, r + borderWidth * 0.25);
    else if (mask === 'rounded') pathRounded(ctx, x - borderWidth * 0.2, y - borderWidth * 0.2, size + borderWidth * 0.4, cornerRadius + 2);
    else pathCircle(ctx, cx, cy, r + borderWidth * 0.35);
    ctx.strokeStyle = borderColor;
    ctx.lineWidth = borderWidth;
    ctx.stroke();
    ctx.restore();
  }
}

// Re-export classic circle helper name used by cards
export { drawMaskedAvatar as drawAvatar };
