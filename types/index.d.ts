/// <reference types="node" />

export type OutputFormat = 'png' | 'jpeg' | 'jpg' | 'webp';
export type SizePreset = 'default' | 'wide' | 'square' | 'story' | 'compact' | 'banner';
export type ThemeName = 'neon' | 'elegant' | 'fantasy' | 'ocean' | 'rose' | 'midnight' | 'modern' | 'anime';
export type AvatarMask = 'circle' | 'rounded' | 'hex';

export interface Theme {
  name?: string;
  bg: string;
  panel: string;
  accent: string;
  accent2: string;
  text: string;
  muted: string;
  danger?: string;
  success?: string;
  shadow?: string;
  radius?: number;
  [key: string]: string | number | undefined;
}

export type CardTheme = ThemeName | (Partial<Theme> & { base?: ThemeName; name?: string });

export interface SizeOptions {
  width?: number;
  height?: number;
  preset?: SizePreset;
}

export interface BaseCardOptions extends SizeOptions {
  theme?: CardTheme;
  brand?: string;
  avatar?: string | Buffer | Uint8Array | { src: string } | null;
  background?: string | Buffer | Uint8Array | null;
  showGrid?: boolean;
  showGlows?: boolean;
  avatarMask?: AvatarMask;
}

export interface CardResult {
  canvas: unknown;
  toBuffer(format?: OutputFormat, quality?: number): Promise<Buffer>;
  save(path: string, format?: OutputFormat, quality?: number): Promise<string>;
  toFile(path: string, format?: OutputFormat, quality?: number): Promise<string>;
  toDataURL(format?: OutputFormat, quality?: number): Promise<string>;
}

export interface WelcomeOptions extends BaseCardOptions {
  username?: string;
  groupName?: string;
  memberCount?: number | string;
  message?: string;
}
export interface GoodbyeOptions extends BaseCardOptions {
  username?: string;
  groupName?: string;
  message?: string;
}
export interface ProfileOptions extends BaseCardOptions {
  name?: string;
  username?: string;
  bio?: string;
  status?: string;
  level?: number | string;
  xp?: number | string;
  joined?: string;
  footer?: string;
}
export interface LevelUpOptions extends BaseCardOptions {
  username?: string;
  oldLevel?: number;
  newLevel?: number;
  xp?: number | string;
  message?: string;
}
export interface LevelOptions extends BaseCardOptions {
  username?: string;
  level?: number;
  xp?: number;
  nextXp?: number;
  rank?: string;
}
export interface RankOptions extends BaseCardOptions {
  username?: string;
  rank?: number | string;
  score?: number | string;
}
export interface LeaderboardEntry {
  name?: string;
  username?: string;
  score?: number;
  xp?: number;
}
export interface LeaderboardOptions extends BaseCardOptions {
  title?: string;
  entries?: LeaderboardEntry[];
}
export interface AchievementOptions extends BaseCardOptions {
  name?: string;
  description?: string;
  icon?: string;
}
export interface InventoryItem {
  name?: string;
  icon?: string;
  quantity?: number;
}
export interface InventoryOptions extends BaseCardOptions {
  title?: string;
  items?: InventoryItem[];
}
export interface CoupleOptions extends BaseCardOptions {
  avatar1?: string | Buffer | Uint8Array | null;
  avatar2?: string | Buffer | Uint8Array | null;
  name1?: string;
  name2?: string;
  percent?: number;
}
export interface BalanceOptions extends BaseCardOptions {
  username?: string;
  balance?: string | number;
  currency?: string;
}
export interface CustomOptions extends BaseCardOptions {
  title?: string;
  description?: string;
}

export function createWelcomeCard(options?: WelcomeOptions): Promise<CardResult>;
export function createGoodbyeCard(options?: GoodbyeOptions): Promise<CardResult>;
export function createProfileCard(options?: ProfileOptions): Promise<CardResult>;
export function createLevelUpCard(options?: LevelUpOptions): Promise<CardResult>;
export function createLevelCard(options?: LevelOptions): Promise<CardResult>;
export function createRankCard(options?: RankOptions): Promise<CardResult>;
export function createLeaderboardCard(options?: LeaderboardOptions): Promise<CardResult>;
export function createAchievementCard(options?: AchievementOptions): Promise<CardResult>;
export function createInventoryCard(options?: InventoryOptions): Promise<CardResult>;
export function createCoupleCard(options?: CoupleOptions): Promise<CardResult>;
export function createBalanceCard(options?: BalanceOptions): Promise<CardResult>;
export function createCustomCard(options?: CustomOptions): Promise<CardResult>;

export function buildCard(
  options: BaseCardOptions,
  painter: (ctx: any, theme: Theme, width: number, height: number) => void | Promise<void>
): Promise<CardResult>;

export function createSurface(options?: SizeOptions): { canvas: unknown; ctx: any; width: number; height: number };
export function makeResult(canvas: unknown): CardResult;
export function resolveTheme(theme?: CardTheme): Theme;
export function resolveSize(options?: SizeOptions): { width: number; height: number };
export function listThemes(): string[];

export const THEMES: Readonly<Record<ThemeName, Readonly<Theme>>>;
export const SIZE_PRESETS: Readonly<Record<SizePreset, { width: number; height: number }>>;

export function loadImageSafe(
  source: string | Buffer | Uint8Array | { src: string } | null | undefined,
  options?: { timeout?: number; useCache?: boolean; throwOnError?: boolean }
): Promise<unknown | null>;
export function clearImageCache(): void;
export function imageCacheSize(): number;
export function registerFont(family: string, filePath: string): Promise<boolean>;
export function fontString(sizePx: number, weight?: string | number, family?: string): string;
export function listRegisteredFonts(): string[];

// Design system
export function panel(ctx: any, x: number, y: number, w: number, h: number, options?: object): void;
export function accentPanel(ctx: any, x: number, y: number, w: number, h: number, theme: Theme, options?: object): void;
export function divider(ctx: any, x: number, y: number, w: number, color?: string, alpha?: number): void;
export function pill(ctx: any, x: number, y: number, w: number, h: number, options?: object): void;
export function drawMaskedAvatar(ctx: any, source: any, x: number, y: number, size: number, options?: object): Promise<void>;
export function rankBadge(ctx: any, value: string | number, x: number, y: number, size: number, theme: Theme, options?: object): void;
export function statusPill(ctx: any, status: string, x: number, y: number, theme: Theme): void;
export function itemChip(ctx: any, icon: string, name: string, qty: number, x: number, y: number, w: number, h: number, theme: Theme): void;
export function softShadow(ctx: any, x: number, y: number, w: number, h: number, r: number, options?: object): void;
export function outerGlow(ctx: any, x: number, y: number, w: number, h: number, r: number, color: string, options?: object): void;
export function glassHighlight(ctx: any, x: number, y: number, w: number, h: number, r: number, options?: object): void;
export function glowingProgress(ctx: any, x: number, y: number, w: number, h: number, value: number, max: number, theme: Theme): number;

export class CanvasCardError extends Error {
  code: string;
  details: unknown;
}
export class ValidationError extends CanvasCardError {}
export class LoadError extends CanvasCardError {}
export class RenderError extends CanvasCardError {}


export function createStatsCard(options?: BaseCardOptions & {
  username?: string;
  title?: string;
  subtitle?: string;
  stats?: Array<{ label?: string; value?: string | number }>;
  wins?: number;
  losses?: number;
  kd?: string | number;
  playtime?: string;
}): Promise<CardResult>;

export type TemplateName = 'classic' | 'minimal' | 'vivid' | 'banner' | 'square' | 'story';
export const TEMPLATE_PRESETS: Readonly<Record<string, object>>;
export function listTemplates(): string[];
export function applyTemplate<T extends object>(options: T & { template?: string }): T;

export function batchRender<T>(
  tasks: Array<() => Promise<T>>,
  options?: { concurrency?: number }
): Promise<Array<{ ok: boolean; value?: T; error?: Error; index: number }>>;

export interface GifResult {
  buffer: Buffer;
  frameCount: number;
  toBuffer(): Promise<Buffer>;
  save(path: string): Promise<string>;
}
export function createAnimatedCard(
  options: BaseCardOptions & { delayMs?: number; gifQuality?: number; gifRepeat?: number },
  frames: Array<{ paint: (ctx: any, theme: Theme, width: number, height: number) => void | Promise<void>; delayMs?: number }>
): Promise<GifResult>;
export function createLevelUpGif(options?: LevelUpOptions & { delayMs?: number }): Promise<GifResult>;

export function canvasBackendInfo(): { source: string; path: string | null };

export const version: string;
