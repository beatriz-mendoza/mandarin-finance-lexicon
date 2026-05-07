import { useState, useEffect } from 'react';
import { vocabularyData } from '../data/vocabulary';
import { phrasesData } from '../data/phrases';

export interface DailyActivity {
  words: number;
  phrases: number;
  wordIds?: number[];
  phraseIds?: number[];
}

interface ProgressState {
  knownWords: number[];
  knownPhrases: number[];
  lastVisitDate: string | null;
  streakDays: number;
  dailyActivity: Record<string, DailyActivity>;
}

const STORAGE_KEY = 'finance_chinese_progress';
const ACTIVITY_RETAIN_DAYS = 90;

function todayStr() {
  return new Date().toISOString().split('T')[0];
}

function pruneActivity(activity: Record<string, DailyActivity>): Record<string, DailyActivity> {
  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - ACTIVITY_RETAIN_DAYS);
  const cutoffStr = cutoff.toISOString().split('T')[0];
  const pruned: Record<string, DailyActivity> = {};
  for (const [key, val] of Object.entries(activity)) {
    if (key >= cutoffStr) {
      pruned[key] = val;
    } else {
      pruned[key] = { words: val.words, phrases: val.phrases };
    }
  }
  return pruned;
}

// Returns the most recent date in dailyActivity that has actual study (words or phrases > 0).
function getLastStudyDate(dailyActivity: Record<string, DailyActivity>): string | null {
  const studyDates = Object.keys(dailyActivity)
    .filter(d => (dailyActivity[d].words ?? 0) > 0 || (dailyActivity[d].phrases ?? 0) > 0)
    .sort();
  return studyDates.length > 0 ? studyDates[studyDates.length - 1] : null;
}

// Computes the new streak value when a study action (mark word/phrase) fires today.
// Only recalculates on the *first* study action of the day so the counter advances at most once per day.
function computeStreakOnStudy(prev: ProgressState, today: string): number {
  const existing = prev.dailyActivity[today];
  const alreadyStudiedToday =
    (existing?.words ?? 0) > 0 || (existing?.phrases ?? 0) > 0;

  if (alreadyStudiedToday) return prev.streakDays;

  const lastStudy = getLastStudyDate(prev.dailyActivity);
  if (!lastStudy) return 1;

  const diffMs = new Date(today).getTime() - new Date(lastStudy).getTime();
  const diffDays = Math.round(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 1) return prev.streakDays + 1;
  if (diffDays === 0) return prev.streakDays;
  return 1;
}

export function useProgress() {
  const [progress, setProgress] = useState<ProgressState>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return {
          ...parsed,
          knownPhrases: parsed.knownPhrases || [],
          dailyActivity: pruneActivity(parsed.dailyActivity || {}),
        };
      } catch (e) {
        console.error('Failed to parse progress', e);
      }
    }
    return {
      knownWords: [],
      knownPhrases: [],
      lastVisitDate: null,
      streakDays: 0,
      dailyActivity: {},
    };
  });

  // Track visits for UI greeting purposes and to initialise today's activity slot.
  // Streak is NOT updated here — it only advances when actual study happens.
  useEffect(() => {
    const today = todayStr();
    setProgress((prev) => {
      const rawActivity = { ...prev.dailyActivity };
      if (!rawActivity[today]) {
        rawActivity[today] = { words: 0, phrases: 0, wordIds: [], phraseIds: [] };
      }
      const dailyActivity = pruneActivity(rawActivity);
      const updated = { ...prev, lastVisitDate: today, dailyActivity };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const markKnown = (id: number) => {
    setProgress((prev) => {
      if (prev.knownWords.includes(id)) return prev;
      const today = todayStr();
      const dailyActivity = { ...prev.dailyActivity };
      const existing = dailyActivity[today] || { words: 0, phrases: 0, wordIds: [], phraseIds: [] };
      dailyActivity[today] = {
        ...existing,
        words: existing.words + 1,
        wordIds: [...(existing.wordIds || []), id],
      };
      const streakDays = computeStreakOnStudy(prev, today);
      const updated = { ...prev, knownWords: [...prev.knownWords, id], dailyActivity, streakDays };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  };

  const markStillLearning = (id: number) => {
    setProgress((prev) => {
      if (!prev.knownWords.includes(id)) return prev;
      const updated = { ...prev, knownWords: prev.knownWords.filter(w => w !== id) };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  };

  const markPhraseKnown = (id: number) => {
    setProgress((prev) => {
      if (prev.knownPhrases.includes(id)) return prev;
      const today = todayStr();
      const dailyActivity = { ...prev.dailyActivity };
      const existing = dailyActivity[today] || { words: 0, phrases: 0, wordIds: [], phraseIds: [] };
      dailyActivity[today] = {
        ...existing,
        phrases: existing.phrases + 1,
        phraseIds: [...(existing.phraseIds || []), id],
      };
      const streakDays = computeStreakOnStudy(prev, today);
      const updated = { ...prev, knownPhrases: [...prev.knownPhrases, id], dailyActivity, streakDays };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  };

  const markPhraseStillLearning = (id: number) => {
    setProgress((prev) => {
      if (!prev.knownPhrases.includes(id)) return prev;
      const updated = { ...prev, knownPhrases: prev.knownPhrases.filter(p => p !== id) };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  };

  const progressPercentage = Math.round((progress.knownWords.length / vocabularyData.length) * 100);

  return {
    progress,
    markKnown,
    markStillLearning,
    markPhraseKnown,
    markPhraseStillLearning,
    progressPercentage,
    totalWords: vocabularyData.length,
    totalPhrases: phrasesData.length,
  };
}
