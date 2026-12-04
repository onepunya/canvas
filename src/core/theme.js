/**
 * Built-in themes + resolver.
 * Themes are plain objects so users can override any key.
 */

export const THEMES = Object.freeze({
  neon: Object.freeze({
    name: 'neon',
    bg: '#090d1b',
    panel: '#111a31',
    accent: '#72e5ff',
    accent2: '#a78bfa',
    text: '#f5f7ff',
    muted: '#a7b2cc',
    danger: '#ff6b8a',
    success: '#5dffa8',
    shadow: '#000000',
    radius: 28
  }),
  elegant: Object.freeze({
    name: 'elegant',
    bg: '#101116',
    panel: '#1b1c24',
    accent: '#e9c77b',
    accent2: '#d7a9a1',
    text: '#fffaf0',
    muted: '#b9b2a8',
    danger: '#e07a7a',
    success: '#9dcf9d',
    shadow: '#000000',
    radius: 24
  }),
  fantasy: Object.freeze({
    name: 'fantasy',
    bg: '#100e20',
    panel: '#211a3a',
    accent: '#f5c86b',
    accent2: '#9b8cff',
    text: '#fff8e9',
    muted: '#c2b9d9',
    danger: '#ff7b9c',
    success: '#8dffb0',
    shadow: '#000000',
    radius: 30
  }),
  ocean: Object.freeze({
    name: 'ocean',
    bg: '#071a27',
    panel: '#0d2b3b',
    accent: '#5ce1d5',
    accent2: '#56a9ff',
    text: '#f0ffff',
    muted: '#9bbec9',
    danger: '#ff7f9f',
    success: '#7dffc2',
    shadow: '#000000',
    radius: 26
  }),
  rose: Object.freeze({
    name: 'rose',
    bg: '#21101f',
    panel: '#351a31',
    accent: '#ff91c8',
    accent2: '#b79aff',
    text: '#fff4fb',
    muted: '#d0aec5',
    danger: '#ff6b8a',
    success: '#9dffc0',
    shadow: '#000000',
    radius: 28
  }),
  midnight: Object.freeze({
    name: 'midnight',
    bg: '#0a0e17',
    panel: '#141a28',
    accent: '#6ea8fe',
    accent2: '#b388ff',
    text: '#eef2ff',
    muted: '#8b9bb4',
    danger: '#ff6b8a',
    success: '#5dffa8',
    shadow: '#000000',
    radius: 26
  }),
  modern: Object.freeze({
    name: 'modern',
    bg: '#0f1115',
    panel: '#181b22',
    accent: '#5b9dff',
    accent2: '#7c6af7',
    text: '#f4f6fb',
    muted: '#9aa3b5',
    danger: '#ff6b8a',
    success: '#3dd68c',
    shadow: '#000000',
    radius: 20
  }),
  anime: Object.freeze({
    name: 'anime',
    bg: '#12081c',
    panel: '#1e1030',
    accent: '#ff6ec7',
    accent2: '#7af0ff',
    text: '#fff5fc',
    muted: '#c9a8d4',
    danger: '#ff5c8a',
    success: '#7dffb2',
    shadow: '#000000',
    radius: 32
  })
});

const DEFAULT = THEMES.neon;

export function resolveTheme(theme = 'neon') {
  if (theme == null || theme === '') return { ...DEFAULT };
  if (typeof theme === 'string') {
    const base = THEMES[theme.toLowerCase()] || DEFAULT;
    return { ...base };
  }
  if (typeof theme === 'object') {
    const baseName = theme.base || theme.name;
    const base = (typeof baseName === 'string' && THEMES[baseName]) ? THEMES[baseName] : DEFAULT;
    return { ...base, ...theme, name: theme.name || base.name };
  }
  return { ...DEFAULT };
}

export function listThemes() {
  return Object.keys(THEMES);
}
