import {
  buildCard,
  roundedRect,
  linearGradient,
  text,
  fitText,
  progressBar,
  statChip
} from '../core/index.js';
import { panel, accentPanel, divider } from '../components/panel.js';
import { drawMaskedAvatar } from '../components/avatar.js';
import { rankBadge, statusPill, itemChip } from '../components/badge.js';
import { glowingProgress } from '../effects/index.js';

export async function createWelcomeCard(o = {}) {
  return buildCard({ ...o }, async (c, t, w, h) => {
    panel(c, 54, 54, w - 108, h - 108, {
      radius: t.radius ?? 34,
      fill: '#ffffff0a',
      stroke: '#ffffff22',
      glow: true,
      glowColor: t.accent
    });
    await drawMaskedAvatar(c, o.avatar, 90, 150, 250, {
      mask: o.avatarMask || 'circle',
      borderColor: t.accent,
      glow: true
    });
    text(c, 'WELCOME', 400, 185, { size: 28, color: t.accent, weight: '800' });
    fitText(c, o.username || 'New Member', 400, 270, 700, { size: 64, color: t.text, weight: '800' });
    text(c, o.groupName || 'OUR COMMUNITY', 404, 322, { size: 24, color: t.muted, weight: '600' });
    accentPanel(c, 400, 370, 460, 72, t, { radius: 18 });
    text(c, `MEMBER #${o.memberCount ?? '---'}`, 430, 416, { size: 24, color: t.text, weight: '700' });
    text(c, o.message || 'Glad to have you here!', 400, 500, { size: 22, color: t.muted, weight: '500' });
    text(c, '✦', 1040, 140, { size: 72, color: t.accent, weight: '400' });
  });
}

export async function createGoodbyeCard(o = {}) {
  return buildCard(o, async (c, t) => {
    panel(c, 70, 70, 1060, 490, {
      radius: t.radius ?? 32,
      fill: '#ffffff0a',
      stroke: '#ffffff20',
      glow: true,
      glowColor: t.accent2
    });
    await drawMaskedAvatar(c, o.avatar, 125, 175, 220, {
      mask: o.avatarMask || 'circle',
      borderColor: t.accent2,
      glow: true,
      glowStrength: 0.28
    });
    text(c, 'GOODBYE', 420, 220, { size: 28, color: t.accent2, weight: '800' });
    fitText(c, o.username || 'Member', 420, 305, 640, { size: 60, color: t.text, weight: '800' });
    text(c, o.groupName || 'COMMUNITY', 425, 358, { size: 24, color: t.muted });
    divider(c, 420, 390, 620, t.muted, 0.2);
    text(c, o.message || 'Thanks for being part of our journey.', 425, 440, { size: 22, color: t.muted });
  });
}

export async function createProfileCard(o = {}) {
  return buildCard(o, async (c, t) => {
    panel(c, 55, 55, 1090, 520, {
      radius: t.radius ?? 32,
      fill: '#ffffff0a',
      stroke: '#ffffff22',
      glow: true,
      glowColor: t.accent
    });
    await drawMaskedAvatar(c, o.avatar, 100, 140, 240, {
      mask: o.avatarMask || 'rounded',
      borderColor: t.accent,
      glow: true,
      cornerRadius: 36
    });
    statusPill(c, o.status || 'ONLINE', 220, 410, t);
    fitText(c, o.name || o.username || 'User Profile', 400, 195, 680, { size: 52, color: t.text, weight: '800' });
    text(c, o.bio || 'Creating something awesome.', 405, 245, { size: 22, color: t.muted });
    statChip(c, 'Level', o.level ?? 1, 400, 300, t);
    statChip(c, 'XP', o.xp ?? 0, 630, 300, t);
    statChip(c, 'Joined', o.joined || 'Recently', 860, 300, t);
    text(c, o.footer || '@onepunya', 405, 480, { size: 18, color: t.accent, weight: '700' });
  });
}

export async function createLevelUpCard(o = {}) {
  return buildCard({ ...o, theme: o.theme || 'fantasy' }, async (c, t) => {
    panel(c, 58, 58, 1084, 514, {
      radius: t.radius ?? 34,
      fill: '#ffffff0a',
      stroke: '#ffffff24',
      glow: true,
      glowColor: t.accent
    });
    text(c, 'LEVEL UP!', 600, 160, { size: 58, color: t.accent, weight: '900', align: 'center' });
    await drawMaskedAvatar(c, o.avatar, 120, 215, 185, {
      mask: o.avatarMask || 'circle',
      borderColor: t.accent,
      glow: true
    });
    fitText(c, o.username || 'Player', 360, 270, 660, { size: 44, color: t.text, weight: '800' });
    text(c, 'LEVEL', 365, 335, { size: 16, color: t.muted, weight: '700' });
    text(c, String(o.oldLevel ?? 1), 365, 410, { size: 54, color: t.muted, weight: '800' });
    text(c, '➜', 500, 405, { size: 40, color: t.accent, weight: '800' });
    text(c, String(o.newLevel ?? 2), 580, 410, { size: 72, color: t.accent, weight: '900' });
    panel(c, 760, 340, 270, 90, { radius: 18, fill: '#ffffff0d', stroke: '#ffffff22', shadow: false, glass: true });
    text(c, 'TOTAL XP', 785, 372, { size: 15, color: t.muted, weight: '700' });
    fitText(c, o.xp ?? 'NEW LEVEL', 785, 412, 230, { size: 26, color: t.text, weight: '800' });
    text(c, o.message || 'Keep going. Your next adventure awaits!', 600, 505, {
      size: 20, color: t.muted, weight: '600', align: 'center'
    });
  });
}

export async function createLevelCard(o = {}) {
  return buildCard(o, async (c, t) => {
    panel(c, 65, 65, 1070, 500, {
      radius: t.radius ?? 30,
      fill: '#ffffff0a',
      stroke: '#ffffff20',
      glow: true,
      glowColor: t.accent
    });
    await drawMaskedAvatar(c, o.avatar, 110, 150, 200, {
      mask: o.avatarMask || 'circle',
      borderColor: t.accent,
      glow: true
    });
    fitText(c, o.username || 'Player', 380, 210, 680, { size: 50, color: t.text, weight: '800' });
    text(c, `LEVEL ${o.level ?? 1}`, 385, 265, { size: 24, color: t.accent, weight: '800' });
    text(c, `${o.xp ?? 0} / ${o.nextXp ?? 1000} XP`, 385, 355, { size: 22, color: t.muted, weight: '600' });
    glowingProgress(c, 385, 380, 680, 26, o.xp ?? 0, o.nextXp ?? 1000, t);
    text(c, o.rank || 'ADVENTURER', 385, 465, { size: 18, color: t.accent2, weight: '700' });
  });
}

export async function createRankCard(o = {}) {
  return buildCard(o, async (c, t) => {
    panel(c, 70, 65, 1060, 500, {
      radius: t.radius ?? 30,
      fill: '#ffffff0a',
      stroke: '#ffffff20',
      glow: true,
      glowColor: t.accent
    });
    await drawMaskedAvatar(c, o.avatar, 120, 165, 210, {
      mask: o.avatarMask || 'hex',
      borderColor: t.accent,
      glow: true,
      borderWidth: 4
    });
    text(c, 'YOUR RANK', 420, 200, { size: 22, color: t.muted, weight: '800' });
    text(c, `#${o.rank ?? 1}`, 415, 310, { size: 96, color: t.accent, weight: '900' });
    fitText(c, o.username || 'Player', 420, 380, 620, { size: 40, color: t.text, weight: '700' });
    text(c, `SCORE  ${o.score ?? 0}`, 420, 445, { size: 22, color: t.muted, weight: '700' });
  });
}

export async function createLeaderboardCard(o = {}) {
  return buildCard(o, async (c, t) => {
    text(c, o.title || 'LEADERBOARD', 90, 120, { size: 42, color: t.accent, weight: '900' });
    const entries = (o.entries || []).slice(0, 8);
    for (let i = 0; i < entries.length; i++) {
      const e = entries[i];
      const y = 155 + i * 50;
      const isTop = i === 0;
      panel(c, 80, y, 1040, 42, {
        radius: 12,
        fill: isTop ? t.accent + '28' : '#ffffff0a',
        stroke: isTop ? t.accent + '55' : '#ffffff14',
        shadow: false,
        glass: isTop,
        glow: isTop,
        glowColor: t.accent
      });
      text(c, String(i + 1).padStart(2, '0'), 105, y + 28, { size: 18, color: t.accent, weight: '800' });
      fitText(c, e.name || e.username || 'Player', 175, y + 28, 650, { size: 19, color: t.text, weight: '700' });
      text(c, String(e.score ?? e.xp ?? 0), 1080, y + 28, {
        size: 18, color: isTop ? t.accent : t.muted, weight: '700', align: 'right'
      });
    }
    if (!entries.length) {
      text(c, 'Pass entries: [{ name, score }]', 90, 210, { size: 22, color: t.muted });
    }
  });
}

export async function createAchievementCard(o = {}) {
  return buildCard({ ...o, theme: o.theme || 'elegant' }, async (c, t) => {
    panel(c, 90, 75, 1020, 480, {
      radius: t.radius ?? 34,
      fill: '#ffffff0a',
      stroke: t.accent + '66',
      glow: true,
      glowColor: t.accent
    });
    text(c, 'ACHIEVEMENT UNLOCKED', 600, 170, {
      size: 28, color: t.accent, weight: '800', align: 'center'
    });
    text(c, o.icon || '✦', 600, 320, { size: 108, color: t.accent, weight: '400', align: 'center' });
    fitText(c, o.name || 'First Achievement', 600, 400, 860, {
      size: 42, color: t.text, weight: '800', align: 'center'
    });
    text(c, o.description || 'A new milestone has been reached.', 600, 460, {
      size: 20, color: t.muted, weight: '500', align: 'center'
    });
  });
}

export async function createInventoryCard(o = {}) {
  return buildCard(o, async (c, t) => {
    text(c, o.title || 'INVENTORY', 80, 110, { size: 40, color: t.accent, weight: '900' });
    const items = (o.items || []).slice(0, 12);
    items.forEach((item, i) => {
      const x = 80 + (i % 4) * 270;
      const y = 150 + Math.floor(i / 4) * 125;
      itemChip(c, item.icon, item.name, item.quantity, x, y, 250, 105, t);
    });
  });
}

export async function createCoupleCard(o = {}) {
  return buildCard({ ...o, theme: o.theme || 'rose' }, async (c, t) => {
    await drawMaskedAvatar(c, o.avatar1, 200, 170, 200, {
      mask: o.avatarMask || 'circle',
      borderColor: t.accent,
      glow: true
    });
    await drawMaskedAvatar(c, o.avatar2, 800, 170, 200, {
      mask: o.avatarMask || 'circle',
      borderColor: t.accent2,
      glow: true
    });
    text(c, '♥', 600, 300, { size: 84, color: t.accent, weight: '700', align: 'center' });
    fitText(c, o.name1 || 'Partner 1', 300, 440, 400, { size: 30, color: t.text, weight: '700', align: 'center' });
    fitText(c, o.name2 || 'Partner 2', 900, 440, 400, { size: 30, color: t.text, weight: '700', align: 'center' });
    accentPanel(c, 480, 480, 240, 48, t, { radius: 24 });
    text(c, `${o.percent ?? 100}% MATCH`, 600, 512, {
      size: 22, color: t.text, weight: '800', align: 'center'
    });
  });
}

export async function createBalanceCard(o = {}) {
  return buildCard({ ...o, theme: o.theme || 'elegant' }, async (c, t) => {
    panel(c, 85, 85, 1030, 460, {
      radius: t.radius ?? 32,
      fill: '#ffffff0a',
      stroke: '#ffffff22',
      glow: true,
      glowColor: t.accent
    });
    await drawMaskedAvatar(c, o.avatar, 135, 165, 150, {
      mask: o.avatarMask || 'rounded',
      borderColor: t.accent,
      glow: true,
      cornerRadius: 28
    });
    text(c, 'WALLET BALANCE', 360, 200, { size: 22, color: t.muted, weight: '700' });
    fitText(c, o.username || 'User', 360, 260, 640, { size: 40, color: t.text, weight: '800' });
    fitText(c, o.balance ?? '0', 360, 375, 680, { size: 72, color: t.accent, weight: '900' });
    text(c, o.currency || 'COINS', 365, 425, { size: 18, color: t.muted, weight: '700' });
  });
}

export async function createCustomCard(o = {}) {
  return buildCard(o, async (c, t, w, h) => {
    panel(c, 60, 60, w - 120, h - 120, {
      radius: t.radius ?? 28,
      fill: '#ffffff0a',
      stroke: '#ffffff22',
      glow: true,
      glowColor: t.accent
    });
    if (o.avatar) {
      await drawMaskedAvatar(c, o.avatar, 100, 170, 175, {
        mask: o.avatarMask || 'circle',
        borderColor: t.accent,
        glow: true
      });
    }
    const x = o.avatar ? 330 : 110;
    fitText(c, o.title || 'CUSTOM CARD', x, 230, w - x - 100, { size: 48, color: t.accent, weight: '900' });
    const lines = String(o.description || 'Build your own card with custom title, description and theme.')
      .split('\n')
      .slice(0, 5);
    lines.forEach((line, i) => {
      fitText(c, line, x, 295 + i * 40, w - x - 120, { size: 24, color: t.text, weight: '500' });
    });
  });
}

export { createStatsCard } from './stats.js';
