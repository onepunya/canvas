# API Reference — @onepunya/canvas-card

## Card generators

All return `Promise<CardResult>`.

| Function | Main options |
|----------|----------------|
| `createWelcomeCard` | `username`, `groupName`, `memberCount`, `message`, `avatar` |
| `createGoodbyeCard` | `username`, `groupName`, `message`, `avatar` |
| `createProfileCard` | `name`, `username`, `bio`, `status`, `level`, `xp`, `joined`, `footer`, `avatar` |
| `createLevelUpCard` | `username`, `oldLevel`, `newLevel`, `xp`, `message`, `avatar` |
| `createLevelCard` | `username`, `level`, `xp`, `nextXp`, `rank`, `avatar` |
| `createRankCard` | `username`, `rank`, `score`, `avatar` |
| `createLeaderboardCard` | `title`, `entries[]` |
| `createAchievementCard` | `name`, `description`, `icon` |
| `createInventoryCard` | `title`, `items[]` |
| `createCoupleCard` | `name1`, `name2`, `avatar1`, `avatar2`, `percent` |
| `createBalanceCard` | `username`, `balance`, `currency`, `avatar` |
| `createStatsCard` | `username`, `title`, `subtitle`, `stats[]` |
| `createCustomCard` | `title`, `description`, `avatar` |

### Shared options (`BaseCardOptions`)

- `width`, `height`, `preset` — size (`default` \| `wide` \| `square` \| `story` \| `compact` \| `banner`)
- `theme` — name or partial object (`neon`, `elegant`, `fantasy`, `ocean`, `rose`, `midnight`, `modern`, `anime`)
- `template` — `classic` \| `minimal` \| `vivid` \| `banner` \| `square` \| `story`
- `brand` — footer brand text
- `avatar` / `background` — URL, path, Buffer, or `{ src }`
- `avatarMask` — `circle` \| `rounded` \| `hex`
- `showGrid`, `showGlows` — background decoration

### CardResult

```ts
toBuffer(format?: 'png'|'jpeg'|'webp', quality?: number): Promise<Buffer>
save(path: string, format?, quality?): Promise<string>
toFile(path, format?, quality?): Promise<string>
toDataURL(format?, quality?): Promise<string>
canvas // raw @napi-rs/canvas instance
```

## GIF

```ts
createLevelUpGif(options): Promise<GifResult>
createAnimatedCard(options, frames): Promise<GifResult>
// GifResult: { buffer, frameCount, toBuffer(), save(path) }
```

## Utilities

- `buildCard(options, painter)` — custom cards
- `batchRender(tasks, { concurrency })`
- `listThemes()`, `listTemplates()`, `resolveTheme()`, `resolveSize()`
- `loadImageSafe()`, `clearImageCache()`, `canvasBackendInfo()`
- Design: `panel`, `drawMaskedAvatar`, `glowingProgress`, `statusPill`, …

## Errors

`ValidationError` · `LoadError` · `RenderError` · `CanvasCardError`
