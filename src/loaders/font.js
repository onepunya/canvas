/**
 * Font loader for @napi-rs/canvas.
 * Currently registers system-safe fallbacks and optional custom fonts.
 * Custom font registration uses GlobalFonts when available.
 */

import { soft } from '../core/errors.js';

const registered = new Map(); // family -> path

/** Preferred font stacks (CSS-like) used by the text helpers */
export const FONT_STACKS = Object.freeze({
  sans: 'Inter, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  display: 'Inter, "Segoe UI", Arial, sans-serif',
  mono: '"JetBrains Mono", "Fira Code", Consolas, monospace'
});

/**
 * Resolve a usable font string for canvas.
 * weight: '400' | '600' | '700' | '800' | '900' or 'normal' | 'bold'
 */
export function fontString(sizePx, weight = '600', family = FONT_STACKS.sans) {
  const w = normalizeWeight(weight);
  return `${w} ${Math.max(1, Math.round(sizePx))}px ${family}`;
}

function normalizeWeight(weight) {
  if (weight == null) return '600';
  const s = String(weight).toLowerCase();
  if (s === 'normal') return '400';
  if (s === 'bold') return '700';
  return String(weight);
}

/**
 * Try to register a font file. Safe no-op if GlobalFonts is unavailable.
 * Returns true if registration succeeded.
 */
export async function registerFont(family, filePath) {
  if (!family || !filePath) return false;
  if (registered.has(family)) return true;

  return soft(async () => {
    const { getGlobalFonts } = await import('./canvas.js');
    const GlobalFonts = getGlobalFonts();
    if (!GlobalFonts || typeof GlobalFonts.registerFromPath !== 'function') {
      return false;
    }
    GlobalFonts.registerFromPath(filePath, family);
    registered.set(family, filePath);
    return true;
  }, false);
}

export function listRegisteredFonts() {
  return Array.from(registered.keys());
}

export function clearFontRegistry() {
  registered.clear();
}
