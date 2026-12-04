# @onepunya/canvas-card

**Production-ready** Skia canvas cards for Node.js and WhatsApp bots ([Baileys](https://github.com/WhiskeySockets/Baileys)).

[![CI](https://github.com/onepunya/canvas-card/actions/workflows/ci.yml/badge.svg)](https://github.com/onepunya/canvas-card/actions/workflows/ci.yml)

```bash
npm install @onepunya/canvas-card
```

Requires **Node.js ≥ 18** and installs `@napi-rs/canvas` (native Skia).

## Quick start

```js
import { createWelcomeCard } from '@onepunya/canvas-card';

const card = await createWelcomeCard({
  username: 'Onepunya',
  groupName: 'My Group',
  memberCount: 128,
  avatar: 'https://example.com/avatar.png',
  theme: 'neon'
});

const buffer = await card.toBuffer('png'); // Baileys: { image: buffer }
// await card.save('./welcome.png');
```

## Card types

| API | Use |
|-----|-----|
| `createWelcomeCard` / `createGoodbyeCard` | Join / leave |
| `createProfileCard` | Profile + status |
| `createLevelUpCard` / `createLevelCard` | Level & XP |
| `createRankCard` / `createLeaderboardCard` | Rankings |
| `createAchievementCard` | Badge |
| `createInventoryCard` | Items |
| `createCoupleCard` | Match |
| `createBalanceCard` | Economy |
| `createStatsCard` | Game stats |
| `createCustomCard` | Free-form |

## Themes & templates

**Themes:** `neon` · `elegant` · `fantasy` · `ocean` · `rose` · `midnight` · `modern` · `anime`

**Templates:** `classic` · `minimal` · `vivid` · `banner` · `square` · `story`

```js
theme: 'anime'
// or
theme: { base: 'ocean', accent: '#ffcc00' }
template: 'vivid'
avatarMask: 'hex' // circle | rounded | hex
```

## Output

- `toBuffer('png' | 'jpeg' | 'webp')`
- `save(path)` / `toDataURL()`

## Batch & GIF

```js
import { batchRender, createRankCard, createLevelUpGif } from '@onepunya/canvas-card';

const results = await batchRender([
  () => createRankCard({ rank: 1, username: 'A' }),
  () => createRankCard({ rank: 2, username: 'B' })
], { concurrency: 2 });

const gif = await createLevelUpGif({ username: 'Ace', oldLevel: 9, newLevel: 10 });
await gif.save('./level-up.gif');
```

## Custom card

```js
import { buildCard, panel, drawMaskedAvatar, text } from '@onepunya/canvas-card';

const card = await buildCard({ theme: 'modern' }, async (ctx, theme, w, h) => {
  panel(ctx, 40, 40, w - 80, h - 80, { glow: true, glowColor: theme.accent });
  await drawMaskedAvatar(ctx, null, 80, 120, 180, { mask: 'hex', borderColor: theme.accent, glow: true });
  text(ctx, 'HELLO', 300, 200, { size: 48, color: theme.text, weight: '800' });
});
```

## Offline / Termux vendor

```bash
npm install @napi-rs/canvas
npm run vendor:canvas   # inside this package or after linking
```

Resolver order: `vendor/@napi-rs/canvas` → `node_modules`.  
**Build the vendor on the same CPU/OS** (do not copy x64 binaries onto ARM Termux).

See [docs/BAILEYS.md](./docs/BAILEYS.md) and [docs/API.md](./docs/API.md).

## Compatibility

| Environment | Notes |
|-------------|--------|
| Node 18+ Linux x64 | Primary CI target |
| Termux ARM64 | Install/build `@napi-rs/canvas` for that arch |
| Baileys | Send `Buffer` as `image` / GIF as `video` + `gifPlayback` |

## License

MIT © onepunya
