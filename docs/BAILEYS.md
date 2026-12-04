# Penggunaan dengan Baileys

```js
import makeWASocket from '@whiskeysockets/baileys';
import { createWelcomeCard } from '@onepunya/canvas-card';

// di event group-participants.update (join)
const card = await createWelcomeCard({
  username: pushName || jid.split('@')[0],
  groupName: groupMetadata.subject,
  memberCount: groupMetadata.participants.length,
  avatar: profilePictureUrl, // opsional
  theme: 'neon'
});

const buffer = await card.toBuffer('png');

await sock.sendMessage(groupId, {
  image: buffer,
  caption: `Welcome @${jid.split('@')[0]}`,
  mentions: [jid]
});
```

GIF level-up:

```js
import { createLevelUpGif } from '@onepunya/canvas-card';

const gif = await createLevelUpGif({
  username: 'Player',
  oldLevel: 9,
  newLevel: 10
});

await sock.sendMessage(chatId, {
  video: gif.buffer,
  gifPlayback: true,
  caption: 'Level up!'
});
// Catatan: beberapa klien WA memperlakukan GIF sebagai video; uji di perangkat target.
```

## Termux

```bash
pkg install nodejs
npm install @napi-rs/canvas @onepunya/canvas-card
# jika perlu offline setelah sekali sukses:
# cd node_modules/@onepunya/canvas-card && npm run vendor:canvas
```
