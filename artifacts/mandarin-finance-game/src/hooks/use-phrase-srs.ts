import { useState, useCallback } from 'react';
import { phrasesData } from '../data/phrases';

const PHRASE_SRS_KEY = 'wsm_phrase_srs_v1';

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
    const raw = localStorage.getItem(PHRASE_SRS_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch { return {}; }
}

function saveStore(store: SRSStore) {
  localStorage.setItem(PHRASE_SRS_KEY, JSON.stringify(store));
}

function getDefaultCard(): SRSCard {
  return { interval: 0, repetitions: 0, easeFactor: 2.5, dueDate: todayStr() };
}

export function usePhraseSRS() {
  const [store, setStore] = useState<SRSStore>(() => loadStore());

  const ratePhrase = useCallback((id: number, rating: SRSRating) => {
    setStore(prev => {
      const card = prev[id] ?? getDefaultCard();
      const updated = sm2(card, rating);
      const next = { ...prev, [id]: updated };
      saveStore(next);
      return next;
    });
  }, []);

  const getPhraseCard = useCallback((id: number): SRSCard => {
    return store[id] ?? getDefaultCard();
  }, [store]);

  const duePhrases = phrasesData.filter(p => {
    const card = store[p.id];
    if (!card) return true;
    return card.dueDate <= todayStr();
  });

  return { ratePhrase, getPhraseCard, duePhrases, totalReviewed: Object.keys(store).length };
}
