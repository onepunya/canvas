import { roundedRect, linearGradient } from '../core/draw.js';
import { softShadow, outerGlow, glassHighlight } from '../effects/index.js';

/**
 * Glass / elevated panel — primary surface for card content.
 */
export function panel(ctx, x, y, w, h, {
  radius = 28,
  fill = '#ffffff0c',
  stroke = '#ffffff22',
  shadow = true,
  glow = false,
  glowColor = '#72e5ff',
  glass = true,
  lineWidth = 1.5
} = {}) {
  if (shadow) {
    softShadow(ctx, x, y, w, h, radius, { opacity: 0.28, blur: 22, offsetY: 12 });
  }
  if (glow) {
    outerGlow(ctx, x, y, w, h, radius, glowColor, { strength: 0.3, spread: 14 });
  }
  roundedRect(ctx, x, y, w, h, radius, fill, stroke, lineWidth);
  if (glass) {
    glassHighlight(ctx, x, y, w, h, radius, { opacity: 0.1 });
  }
}

/**
 * Accent gradient panel (for CTAs / highlight blocks).
 */
export function accentPanel(ctx, x, y, w, h, theme, {
  radius = 20,
  alpha = '35'
} = {}) {
  const fill = linearGradient(
    ctx, x, y, w, h,
    theme.accent + alpha,
    theme.accent2 + alpha
  );
  roundedRect(ctx, x, y, w, h, radius, fill, theme.accent + '44', 1.5);
  glassHighlight(ctx, x, y, w, h, radius, { opacity: 0.08 });
}

/**
 * Thin horizontal divider with fade ends.
 */
export function divider(ctx, x, y, w, color = '#ffffff', alpha = 0.18) {
  const g = ctx.createLinearGradient(x, y, x + w, y);
  const a = Math.round(alpha * 255).toString(16).padStart(2, '0');
  g.addColorStop(0, color + '00');
  g.addColorStop(0.15, color + a);
  g.addColorStop(0.85, color + a);
  g.addColorStop(1, color + '00');
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, 1.5);
}

/**
 * Small pill / chip.
 */
export function pill(ctx, x, y, w, h, {
  fill = '#ffffff14',
  stroke = '#ffffff28',
  radius
} = {}) {
  const r = radius ?? h / 2;
  roundedRect(ctx, x, y, w, h, r, fill, stroke, 1);
}
