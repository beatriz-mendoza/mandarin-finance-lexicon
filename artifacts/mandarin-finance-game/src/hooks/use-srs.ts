import { useState, useCallback } from 'react';
import { vocabularyData } from '../data/vocabulary';

const SRS_KEY = 'wsm_srs_v1';

export type MasteryLevel = 'new' | 'learning' | 'familiar' | 'mastered';

export const MASTERY_CONFIG: Record<MasteryLevel, { label: string; color: string; dot: string }> = {
  new:      { label: 'New',      color: 'text-emerald-500', dot: 'bg-emerald-400' },
  learning: { label: 'Learning', color: 'text-amber-600',   dot: 'bg-amber-400'  },
  familiar: { label: 'Familiar', color: 'text-blue-600',    dot: 'bg-blue-400'   },
  mastered: { label: 'Mastered', color: 'text-green-700',   dot: 'bg-green-600'  },
};

export function getMasteryLevel(card: SRSCard | undefined): MasteryLevel {
  if (!card || (card.repetitions === 0 && card.interval === 0)) return 'new';
  if (card.repetitions <= 1) return 'learning';
  if (card.repetitions <= 3) return 'familiar';
  return 'mastered';
}

export type SRSRating = 'again' | 'hard' | 'good' | 'easy';

export interface SRSCard {
  interval: number;
  repetitions: number;
  easeFactor: number;
  dueDate: string;
}

type SRSStore = Record<number, SRSCard>;

function todayStr() {
  return new Date().toISOString().split('T')[0];
}

function addDays(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().split('T')[0];
}

// SM-2 scale: 0–5. Scores ≥ 3 = correct recall (streak preserved).
// again=1 (fail/reset), hard=3 (difficult but correct, streak preserved),
// good=4 (correct with some thought), easy=5 (perfect recall).
function ratingToScore(rating: SRSRating): number {
  return { again: 1, hard: 3, good: 4, easy: 5 }[rating];
}

function sm2(card: SRSCard, rating: SRSRating): SRSCard {
  const q = ratingToScore(rating);
  let { interval, repetitions, easeFactor } = card;

  if (q < 3) {
    repetitions = 0;
    interval = 1;
  } else {
    if (repetitions === 0) interval = 1;
    else if (repetitions === 1) interval = 6;
    else interval = Math.round(interval * easeFactor);
    repetitions += 1;
  }

  easeFactor = easeFactor + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02));
  easeFactor = Math.max(1.3, Math.min(2.5, easeFactor));

  return { interval, repetitions, easeFactor, dueDate: addDays(interval) };
}

function loadStore(): SRSStore {
  try {
    const raw = localStorage.getItem(SRS_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveStore(store: SRSStore) {
  localStorage.setItem(SRS_KEY, JSON.stringify(store));
}

function getDefaultCard(): SRSCard {
  return { interval: 0, repetitions: 0, easeFactor: 2.5, dueDate: todayStr() };
}

export function useSRS() {
  const [store, setStore] = useState<SRSStore>(() => loadStore());

  const getCard = useCallback((id: number): SRSCard => {
    return store[id] ?? getDefaultCard();
  }, [store]);

  const rateCard = useCallback((id: number, rating: SRSRating) => {
    const card = store[id] ?? getDefaultCard();
    const updated = sm2(card, rating);
    setStore(prev => {
      const next = { ...prev, [id]: updated };
      saveStore(next);
      return next;
    });
  }, [store]);

  const dueWords = vocabularyData.filter(w => {
    const card = store[w.id];
    if (!card) return true;
    return card.dueDate <= todayStr();
  });

  const totalReviewed = Object.keys(store).length;
  const totalDue = dueWords.length;

  const getMastery = useCallback((id: number): MasteryLevel => {
    return getMasteryLevel(store[id]);
  }, [store]);

  return { getCard, rateCard, getMastery, dueWords, totalReviewed, totalDue };
}
