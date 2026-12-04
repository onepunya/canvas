import { text, fitText, roundedRect } from '../core/draw.js';
import { pill } from './panel.js';

/**
 * Rank / level badge (circle or rounded square).
 */
export function rankBadge(ctx, value, x, y, size, theme, {
  label = null
} = {}) {
  const r = size / 2;
  const cx = x + r;
  const cy = y + r;

  // ring
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = theme.accent + '22';
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = theme.accent;
  ctx.stroke();

  // inner
  ctx.beginPath();
  ctx.arc(cx, cy, r - 8, 0, Math.PI * 2);
  ctx.fillStyle = theme.panel || '#111a31';
  ctx.fill();

  fitText(ctx, value, cx, cy + size * 0.12, size * 0.7, {
    size: size * 0.38,
    color: theme.accent,
    weight: '900',
    align: 'center'
  });

  if (label) {
    text(ctx, label, cx, y + size + 22, {
      size: 14,
      color: theme.muted,
      weight: '700',
      align: 'center'
    });
  }
}

/**
 * Status pill (ONLINE / OFFLINE / BUSY).
 */
export function statusPill(ctx, status, x, y, theme) {
  const s = String(status || 'ONLINE').toUpperCase();
  const colors = {
    ONLINE: theme.success || '#5dffa8',
    OFFLINE: theme.muted,
    BUSY: theme.danger || '#ff6b8a',
    AFK: theme.accent2,
    IDLE: theme.muted
  };
  const color = colors[s] || theme.accent;
  const w = Math.max(88, s.length * 11 + 28);
  const h = 28;
  pill(ctx, x - w / 2, y, w, h, {
    fill: color + '22',
    stroke: color + '66'
  });
  // dot
  ctx.beginPath();
  ctx.arc(x - w / 2 + 16, y + h / 2, 4, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
  text(ctx, s, x + 4, y + 19, {
    size: 13,
    color,
    weight: '800',
    align: 'center'
  });
}

/**
 * Small icon + label chip for inventory / stats.
 */
export function itemChip(ctx, icon, name, qty, x, y, w, h, theme) {
  roundedRect(ctx, x, y, w, h, 16, '#ffffff0c', '#ffffff20', 1.2);
  text(ctx, icon || '◇', x + 20, y + h * 0.62, {
    size: 28,
    color: theme.accent,
    weight: '700'
  });
  fitText(ctx, name || 'Item', x + 58, y + h * 0.42, w - 78, {
    size: 18,
    color: theme.text,
    weight: '700'
  });
  text(ctx, `x${qty ?? 1}`, x + 58, y + h * 0.72, {
    size: 14,
    color: theme.muted,
    weight: '600'
  });
}
