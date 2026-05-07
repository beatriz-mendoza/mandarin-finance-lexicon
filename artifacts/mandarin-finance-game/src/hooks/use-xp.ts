import { useState, useCallback } from 'react';

const XP_KEY = 'wsm_xp_v1';

export type WallStreetRank = 'Intern' | 'Analyst' | 'Associate' | 'VP' | 'MD';

export interface XPData {
  totalXP: number;
  todayXP: number;
  lastActivityDate: string;
  currentStreak: number;
  longestStreak: number;
}

const RANKS: { min: number; max: number; rank: WallStreetRank }[] = [
  { min: 0,    max: 199,      rank: 'Intern'    },
  { min: 200,  max: 499,      rank: 'Analyst'   },
  { min: 500,  max: 999,      rank: 'Associate' },
  { min: 1000, max: 1999,     rank: 'VP'        },
  { min: 2000, max: Infinity, rank: 'MD'        },
];

export function getRank(xp: number): WallStreetRank {
  return (RANKS.find(r => xp >= r.min && xp <= r.max) ?? RANKS[RANKS.length - 1]).rank;
}

export function getNextRank(xp: number): WallStreetRank | null {
  const idx = RANKS.findIndex(r => xp >= r.min && xp <= r.max);
  return idx >= 0 && idx < RANKS.length - 1 ? RANKS[idx + 1].rank : null;
}

export function getNextRankXP(xp: number): number {
  const next = RANKS.find(r => xp < r.min);
  return next ? next.min : Infinity;
}

export function getLevelProgress(xp: number): number {
  const current = RANKS.find(r => xp >= r.min && xp <= r.max) ?? RANKS[RANKS.length - 1];
  if (current.max === Infinity) return 100;
  const range = current.max - current.min + 1;
  return Math.round(((xp - current.min) / range) * 100);
}

function todayStr() {
  return new Date().toISOString().split('T')[0];
}

function yesterdayStr() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toISOString().split('T')[0];
}

function loadData(): XPData {
  try {
    const raw = localStorage.getItem(XP_KEY);
    return raw ? JSON.parse(raw) : defaultData();
  } catch {
    return defaultData();
  }
}

function defaultData(): XPData {
  return { totalXP: 0, todayXP: 0, lastActivityDate: '', currentStreak: 0, longestStreak: 0 };
}

function saveData(data: XPData) {
  localStorage.setItem(XP_KEY, JSON.stringify(data));
}

export function useXP() {
  const [data, setData] = useState<XPData>(() => loadData());

  const addXP = useCallback((amount: number) => {
    setData(prev => {
      const today = todayStr();
      const yesterday = yesterdayStr();
      let { currentStreak, longestStreak, todayXP } = prev;

      if (prev.lastActivityDate === today) {
        todayXP += amount;
      } else if (prev.lastActivityDate === yesterday) {
        currentStreak += 1;
        longestStreak = Math.max(longestStreak, currentStreak);
        todayXP = amount;
      } else {
        currentStreak = 1;
        longestStreak = Math.max(longestStreak, 1);
        todayXP = amount;
      }

      const next: XPData = {
        totalXP: prev.totalXP + amount,
        todayXP,
        lastActivityDate: today,
        currentStreak,
        longestStreak,
      };
      saveData(next);
      return next;
    });
  }, []);

  return {
    ...data,
    addXP,
    rank: getRank(data.totalXP),
    nextRank: getNextRank(data.totalXP),
    nextRankXP: getNextRankXP(data.totalXP),
    levelProgress: getLevelProgress(data.totalXP),
  };
}
