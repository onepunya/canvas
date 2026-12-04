/**
 * Named layout / style presets applied on top of card options.
 */
export const TEMPLATE_PRESETS = Object.freeze({
  /** Default landscape WhatsApp card */
  classic: {
    preset: 'default',
    showGrid: true,
    showGlows: true
  },
  /** Clean, less decoration */
  minimal: {
    preset: 'default',
    theme: { base: 'modern' },
    showGrid: false,
    showGlows: false
  },
  /** Strong glow / anime feel */
  vivid: {
    preset: 'default',
    theme: { base: 'anime' },
    showGrid: true,
    showGlows: true
  },
  /** Wide banner */
  banner: {
    preset: 'banner',
    showGrid: false,
    showGlows: true
  },
  /** Square (profile-style posts) */
  square: {
    preset: 'square',
    showGrid: true,
    showGlows: true
  },
  /** Story / status vertical */
  story: {
    preset: 'story',
    showGrid: false,
    showGlows: true
  }
});

/**
 * Merge template preset name into user options.
 * User options always win over preset defaults.
 */
export function applyTemplate(options = {}) {
  const name = options.template;
  if (!name || typeof name !== 'string') return { ...options };
  const base = TEMPLATE_PRESETS[name.toLowerCase()];
  if (!base) return { ...options };

  const merged = { ...base, ...options };
  // deep-merge theme if both are objects
  if (base.theme && options.theme && typeof options.theme === 'object' && typeof base.theme === 'object') {
    merged.theme = { ...base.theme, ...options.theme };
  } else if (base.theme && !options.theme) {
    merged.theme = base.theme;
  }
  delete merged.template;
  return merged;
}

export function listTemplates() {
  return Object.keys(TEMPLATE_PRESETS);
}
