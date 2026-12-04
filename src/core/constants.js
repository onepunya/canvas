/** Default canvas size (landscape card, good for WhatsApp) */
export const DEFAULT_WIDTH = 1200;
export const DEFAULT_HEIGHT = 630;

/** Supported image output formats */
export const OUTPUT_FORMATS = Object.freeze(['png', 'jpeg', 'jpg', 'webp']);

/** Normalize format name */
export function normalizeFormat(format = 'png') {
  const f = String(format || 'png').toLowerCase();
  if (f === 'jpg') return 'jpeg';
  if (OUTPUT_FORMATS.includes(f)) return f;
  return 'png';
}

/** Size presets for common use-cases */
export const SIZE_PRESETS = Object.freeze({
  default: { width: 1200, height: 630 },
  wide: { width: 1280, height: 720 },
  square: { width: 1080, height: 1080 },
  story: { width: 1080, height: 1920 },
  compact: { width: 900, height: 500 },
  banner: { width: 1500, height: 500 }
});

export function resolveSize(options = {}) {
  if (options.preset && SIZE_PRESETS[options.preset]) {
    const p = SIZE_PRESETS[options.preset];
    return {
      width: Math.max(100, Math.round(options.width ?? p.width)),
      height: Math.max(100, Math.round(options.height ?? p.height))
    };
  }
  return {
    width: Math.max(100, Math.round(options.width ?? DEFAULT_WIDTH)),
    height: Math.max(100, Math.round(options.height ?? DEFAULT_HEIGHT))
  };
}
