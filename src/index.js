/**
 * @onepunya/canvas-card
 * Skia-powered canvas cards for Node.js & WhatsApp bots (Baileys).
 */

export {
  createWelcomeCard,
  createGoodbyeCard,
  createProfileCard,
  createLevelUpCard,
  createLevelCard,
  createRankCard,
  createLeaderboardCard,
  createAchievementCard,
  createInventoryCard,
  createCoupleCard,
  createBalanceCard,
  createCustomCard,
  createStatsCard
} from './cards/index.js';

export {
  buildCard,
  createSurface,
  makeResult,
  resolveTheme,
  resolveSize,
  THEMES,
  listThemes,
  SIZE_PRESETS,
  TEMPLATE_PRESETS,
  applyTemplate,
  listTemplates,
  roundedRect,
  linearGradient,
  text,
  fitText,
  drawAvatar,
  progressBar,
  statChip,
  drawBrandedBackground,
  CanvasCardError,
  ValidationError,
  LoadError,
  RenderError
} from './core/index.js';

export { panel, accentPanel, divider, pill } from './components/panel.js';
export { drawMaskedAvatar } from './components/avatar.js';
export { rankBadge, statusPill, itemChip } from './components/badge.js';
export {
  softShadow,
  outerGlow,
  glassHighlight,
  ambientGlows,
  diagonalGrid,
  vignette,
  glowingProgress
} from './effects/index.js';

export { batchRender } from './utils/batch.js';
export { createAnimatedCard, createLevelUpGif } from './animation/index.js';

export { loadImageSafe, clearImageCache, imageCacheSize } from './loaders/image.js';
export { registerFont, fontString, listRegisteredFonts } from './loaders/font.js';
export { canvasBackendInfo, getCanvas } from './loaders/canvas.js';

export const version = '1.0.0';
