// ============================================================
// CyberPath AI — Utility Helpers
// ============================================================

import { LEVELS } from './constants';

export function getLevelFromXP(xp: number) {
  let current = LEVELS[0];
  for (const level of LEVELS) {
    if (xp >= level.minXP) current = level;
    else break;
  }
  return current;
}

export function getNextLevel(xp: number) {
  const currentLevel = getLevelFromXP(xp);
  const nextIdx = LEVELS.findIndex(l => l.level === currentLevel.level) + 1;
  return nextIdx < LEVELS.length ? LEVELS[nextIdx] : null;
}

export function getXPProgress(xp: number) {
  const current = getLevelFromXP(xp);
  const next = getNextLevel(xp);
  if (!next) return 100;
  const range = next.minXP - current.minXP;
  const progress = xp - current.minXP;
  return Math.round((progress / range) * 100);
}

export function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function timeAgo(dateStr: string) {
  const seconds = Math.floor((Date.now() - new Date(dateStr).getTime()) / 1000);
  const intervals = [
    { label: 'year', seconds: 31536000 },
    { label: 'month', seconds: 2592000 },
    { label: 'week', seconds: 604800 },
    { label: 'day', seconds: 86400 },
    { label: 'hour', seconds: 3600 },
    { label: 'minute', seconds: 60 },
  ];
  for (const interval of intervals) {
    const count = Math.floor(seconds / interval.seconds);
    if (count >= 1) return `${count} ${interval.label}${count > 1 ? 's' : ''} ago`;
  }
  return 'just now';
}

export function generateId() {
  return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
}

export function cn(...classes: (string | boolean | undefined | null)[]) {
  return classes.filter(Boolean).join(' ');
}

export function truncate(str: string, len: number) {
  return str.length > len ? str.substring(0, len) + '...' : str;
}

export function getDifficultyColor(difficulty: string) {
  switch (difficulty) {
    case 'beginner': return '#10B981';
    case 'intermediate': return '#F59E0B';
    case 'advanced': return '#EF4444';
    default: return '#6B7280';
  }
}

export function getRarityColor(rarity: string) {
  switch (rarity) {
    case 'common': return '#6B7280';
    case 'rare': return '#3B82F6';
    case 'epic': return '#8B5CF6';
    case 'legendary': return '#FFD700';
    default: return '#6B7280';
  }
}

export function getStreakDays(streaks: { date: string }[]) {
  if (!streaks.length) return 0;
  const sorted = [...streaks].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  const today = new Date().toISOString().split('T')[0];
  const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
  
  if (sorted[0].date !== today && sorted[0].date !== yesterday) return 0;
  
  let count = 1;
  for (let i = 1; i < sorted.length; i++) {
    const prev = new Date(sorted[i - 1].date).getTime();
    const curr = new Date(sorted[i].date).getTime();
    if (prev - curr === 86400000) count++;
    else break;
  }
  return count;
}

export function animateCounter(target: number, _duration: number = 2000): number[] {
  const frames = 60;
  const step = target / frames;
  return Array.from({ length: frames }, (_, i) => Math.round(step * (i + 1)));
}

export function getInitials(name: string) {
  return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
}
