import { buildCard, text, fitText, statChip } from '../core/index.js';
import { panel, divider } from '../components/panel.js';
import { drawMaskedAvatar } from '../components/avatar.js';

/**
 * Game / player statistics card.
 * options.stats: Array<{ label, value }> up to 8
 */
export async function createStatsCard(o = {}) {
  return buildCard({ ...o, theme: o.theme || 'midnight' }, async (c, t, w, h) => {
    panel(c, 55, 55, w - 110, h - 110, {
      radius: t.radius ?? 30,
      fill: '#ffffff0a',
      stroke: '#ffffff22',
      glow: true,
      glowColor: t.accent
    });

    await drawMaskedAvatar(c, o.avatar, 90, 120, 160, {
      mask: o.avatarMask || 'rounded',
      borderColor: t.accent,
      glow: true,
      cornerRadius: 28
    });

    text(c, o.title || 'GAME STATS', 290, 150, { size: 22, color: t.accent, weight: '800' });
    fitText(c, o.username || 'Player', 290, 210, 720, { size: 44, color: t.text, weight: '800' });
    text(c, o.subtitle || 'Season performance', 290, 250, { size: 18, color: t.muted, weight: '600' });

    divider(c, 90, 310, w - 180, t.muted, 0.2);

    const stats = (o.stats || [
      { label: 'Wins', value: o.wins ?? 0 },
      { label: 'Losses', value: o.losses ?? 0 },
      { label: 'K/D', value: o.kd ?? '0.0' },
      { label: 'Playtime', value: o.playtime || '0h' }
    ]).slice(0, 8);

    const cols = Math.min(4, Math.max(2, stats.length));
    const gap = 20;
    const chipW = Math.floor((w - 180 - gap * (cols - 1)) / cols);
    stats.forEach((s, i) => {
      const col = i % cols;
      const row = Math.floor(i / cols);
      const x = 90 + col * (chipW + gap);
      const y = 340 + row * 110;
      statChip(c, s.label || 'Stat', s.value ?? '—', x, y, t, { width: chipW, height: 92 });
    });
  });
}
