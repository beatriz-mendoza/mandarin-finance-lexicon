import { useState, useCallback } from 'react';

export type DifficultyLevel = 1 | 2 | 3;

export interface DifficultyConfig {
  level: DifficultyLevel;
  label: string;
  code: string;
  showPinyinOnFlashcardFront: boolean;
  showPinyinInQuiz: boolean;
  quizChoices: number;
  matchPairs: number;
  showPinyinInPhrase: boolean;
}

const DIFFICULTY_CONFIGS: Record<DifficultyLevel, DifficultyConfig> = {
  1: {
    level: 1,
    label: 'Recruit',
    code: 'RECRUIT',
    showPinyinOnFlashcardFront: true,
    showPinyinInQuiz: true,
    quizChoices: 2,
    matchPairs: 4,
    showPinyinInPhrase: true,
  },
  2: {
    level: 2,
    label: 'Analyst',
    code: 'ANALYST',
    showPinyinOnFlashcardFront: true,
    showPinyinInQuiz: true,
    quizChoices: 4,
    matchPairs: 6,
    showPinyinInPhrase: true,
  },
  3: {
    level: 3,
    label: 'Wolf',
    code: 'WOLF',
    showPinyinOnFlashcardFront: false,
    showPinyinInQuiz: false,
    quizChoices: 6,
    matchPairs: 8,
    showPinyinInPhrase: false,
  },
};

const STORAGE_KEY = 'finance_chinese_difficulty';

export function useDifficulty() {
  const [level, setLevel] = useState<DifficultyLevel>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    const parsed = Number(saved);
    if (parsed === 1 || parsed === 2 || parsed === 3) return parsed;
    return 2;
  });

  const setDifficulty = useCallback((newLevel: DifficultyLevel) => {
    setLevel(newLevel);
    localStorage.setItem(STORAGE_KEY, String(newLevel));
  }, []);

  return {
    difficulty: DIFFICULTY_CONFIGS[level],
    level,
    setDifficulty,
  };
}
