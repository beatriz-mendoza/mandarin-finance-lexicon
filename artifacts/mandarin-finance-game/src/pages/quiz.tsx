import { useState, useRef, useEffect, useCallback } from "react";
import { vocabularyData, VocabularyWord } from "@/data/vocabulary";
import { useDifficulty } from "@/hooks/use-difficulty";
import { useSpeech } from "@/hooks/use-speech";
import { CheckCircle2, XCircle, ArrowRight, Trophy, RefreshCcw, Keyboard, Timer, ChevronDown, ChevronUp } from "lucide-react";
import { cn, chineseCharFontSize } from "@/lib/utils";
import { trackAnswer } from "@/hooks/use-errors";

function GridOverlay() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none select-none"
      style={{
        backgroundImage: [
          "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px)",
          "linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
        ].join(", "),
        backgroundSize: "12px 12px",
      }}
    />
  );
}

const QUESTIONS_PER_ROUND = 10;
const TIMER_SECONDS = 20;
const BEST_KEY_QUIZ = 'wsm_quiz_best';

type QuizState = 'start' | 'playing' | 'end';
type QuizMode = 'choice' | 'recall';

interface Question {
  word: VocabularyWord;
  options: string[];
}

function normalise(s: string) {
  return s.trim().toLowerCase().replace(/[^a-z\s]/g, '');
}

function loadBest(key: string): number {
  try { return parseInt(localStorage.getItem(key) || '0') || 0; } catch { return 0; }
}
function saveBest(key: string, score: number) {
  try { localStorage.setItem(key, String(score)); } catch {}
}

export default function Quiz() {
  const { difficulty } = useDifficulty();
  const { speak } = useSpeech();
  const [gameState, setGameState] = useState<QuizState>('start');
  const [quizMode, setQuizMode] = useState<QuizMode>('choice');
  const [timerEnabled, setTimerEnabled] = useState(false);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [typedAnswer, setTypedAnswer] = useState('');
  const [isCorrectTyped, setIsCorrectTyped] = useState<boolean | null>(null);
  const [popKey, setPopKey] = useState<string | null>(null);
  const [timeLeft, setTimeLeft] = useState(TIMER_SECONDS);
  const [missedWords, setMissedWords] = useState<VocabularyWord[]>([]);
  const [showMissed, setShowMissed] = useState(false);
  const [, setXpFlash] = useState<string | null>(null);
  const [bestSnapshot, setBestSnapshot] = useState<{ best: number; isNew: boolean } | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const advanceQuestion = useCallback((correct: boolean, answeredWord: VocabularyWord) => {
    if (!correct) {
      setMissedWords(prev => prev.some(w => w.id === answeredWord.id) ? prev : [...prev, answeredWord]);
    }
    setCurrentQuestionIndex(i => {
      const next = i + 1;
      if (next >= QUESTIONS_PER_ROUND) {
        return i;
      }
      return next;
    });
  }, []);

  useEffect(() => {
    if (!timerEnabled || gameState !== 'playing' || isAnswered) return;
    if (timeLeft <= 0) {
      const word = questions[currentQuestionIndex]?.word;
      if (word) setMissedWords(prev => prev.some(w => w.id === word.id) ? prev : [...prev, word]);
      setIsAnswered(true);
      setSelectedAnswer(null);
      setTimeout(() => nextQuestion(), 900);
      return;
    }
    const t = setTimeout(() => setTimeLeft(s => s - 1), 1000);
    return () => clearTimeout(t);
  }, [timeLeft, timerEnabled, gameState, isAnswered, currentQuestionIndex]);

  useEffect(() => {
    if (gameState !== 'end') { setBestSnapshot(null); return; }
    const prevBest = loadBest(BEST_KEY_QUIZ);
    const isNew = score > prevBest;
    if (isNew) saveBest(BEST_KEY_QUIZ, score);
    setBestSnapshot({ best: isNew ? score : prevBest, isNew });
  }, [gameState, score]);

  const startQuiz = () => {
    const shuffled = [...vocabularyData].sort(() => Math.random() - 0.5);
    const selected = shuffled.slice(0, QUESTIONS_PER_ROUND);
    const generatedQuestions = selected.map(word => {
      const otherWords = vocabularyData.filter(w => w.id !== word.id);
      const randomOthers = [...otherWords].sort(() => Math.random() - 0.5).slice(0, difficulty.quizChoices - 1);
      const options = [word.english, ...randomOthers.map(w => w.english)].sort(() => Math.random() - 0.5);
      return { word, options };
    });
    setQuestions(generatedQuestions);
    setCurrentQuestionIndex(0);
    setScore(0);
    setSelectedAnswer(null);
    setIsAnswered(false);
    setTypedAnswer('');
    setIsCorrectTyped(null);
    setXpFlash(null);
    setTimeLeft(TIMER_SECONDS);
    setMissedWords([]);
    setShowMissed(false);
    setGameState('playing');
  };

  const moveNext = () => {
    setCurrentQuestionIndex(i => {
      if (i + 1 >= QUESTIONS_PER_ROUND) return i;
      return i + 1;
    });
    setSelectedAnswer(null);
    setIsAnswered(false);
    setTypedAnswer('');
    setIsCorrectTyped(null);
    setTimeLeft(TIMER_SECONDS);
    setTimeout(() => inputRef.current?.focus(), 100);
  };

  const nextQuestion = () => {
    const isLast = currentQuestionIndex >= QUESTIONS_PER_ROUND - 1;
    if (isLast) {
      setGameState('end');
    } else {
      moveNext();
    }
  };

  const handleAnswer = (answer: string) => {
    if (isAnswered) return;
    setSelectedAnswer(answer);
    setIsAnswered(true);
    const w = questions[currentQuestionIndex].word;
    const correct = answer === w.english;
    trackAnswer({ id: w.id, cat: w.category, m: 'q', ts: Date.now(), ok: correct, ch: w.chinese, en: w.english, py: w.pinyin });
    if (correct) {
      setScore(s => s + 1);
      navigator.vibrate?.(40);
      setPopKey(answer);
      setTimeout(() => setPopKey(null), 550);
    } else {
      setMissedWords(prev => prev.some(x => x.id === w.id) ? prev : [...prev, w]);
    }
  };

  const handleRecallSubmit = () => {
    if (isAnswered || !typedAnswer.trim()) return;
    const w = questions[currentQuestionIndex].word;
    const correct = normalise(w.english);
    const typed = normalise(typedAnswer);
    const isRight = typed === correct || correct.includes(typed) || typed.includes(correct);
    setIsCorrectTyped(isRight);
    setIsAnswered(true);
    trackAnswer({ id: w.id, cat: w.category, m: 'q', ts: Date.now(), ok: isRight, ch: w.chinese, en: w.english, py: w.pinyin });
    if (isRight) {
      setScore(s => s + 1);
      navigator.vibrate?.(40);
      setPopKey("__recall__");
      setTimeout(() => setPopKey(null), 550);
    } else {
      setMissedWords(prev => prev.some(x => x.id === w.id) ? prev : [...prev, w]);
    }
  };

  if (gameState === 'start') {
    return (
      <div className="max-w-sm mx-auto pt-8 sm:pt-16">
        {/* ── Single unified dark glass card ─────────────────────── */}
        <div
          className="relative overflow-hidden rounded-3xl"
          style={{
            background: "linear-gradient(145deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0.03) 100%), rgba(255,255,255,0.07)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            border: "1px solid rgba(206,255,0,0.22)",
            boxShadow: "inset 0 1px 0 rgba(255,255,255,0.12), 0 24px 48px rgba(0,0,0,0.40)",
          }}
        >
          <GridOverlay />

          {/* Ghost character watermark */}
          <div
            aria-hidden="true"
            className="absolute right-[-1.5rem] top-1/2 -translate-y-1/2 pointer-events-none select-none font-serif font-bold leading-none"
            style={{ fontSize: "11rem", color: "rgba(255,255,255,0.05)" }}
          >
            考
          </div>

          <div className="relative px-8 pt-9 pb-8 flex flex-col items-center gap-7">

            {/* Icon — lime-tinted glass circle */}
            <div
              className="w-14 h-14 flex items-center justify-center shrink-0"
              style={{ background: "rgba(200,241,53,0.12)", border: "1px solid rgba(200,241,53,0.30)", borderRadius: "16px" }}
            >
              <Trophy className="w-7 h-7" style={{ color: "#CEFF00" }} />
            </div>

            {/* Title + hero number */}
            <div className="text-center space-y-1.5">
              <h1
                className="text-xl font-bold"
                style={{ color: "rgba(255,255,255,0.90)" }}
              >
                Due Diligence
              </h1>

              {/* 48px hero count — Bloomberg data point */}
              <div className="flex items-baseline justify-center gap-2 mt-2">
                <span
                  className="font-extrabold tabular-nums leading-none"
                  style={{ fontSize: "3rem", color: "rgba(255,255,255,0.90)" }}
                >
                  {QUESTIONS_PER_ROUND}
                </span>
                <span
                  className="text-sm font-medium"
                  style={{ color: "rgba(255,255,255,0.35)" }}
                >
                  questions
                </span>
                {quizMode === 'choice' && (
                  <>
                    <span style={{ color: "rgba(255,255,255,0.18)" }}>·</span>
                    <span
                      className="font-extrabold tabular-nums leading-none"
                      style={{ fontSize: "3rem", color: "rgba(255,255,255,0.55)" }}
                    >
                      {difficulty.quizChoices}
                    </span>
                    <span
                      className="text-sm font-medium"
                      style={{ color: "rgba(255,255,255,0.30)" }}
                    >
                      choices
                    </span>
                  </>
                )}
              </div>
            </div>

            {/* Mode toggle pills — lime border when selected */}
            <div className="w-full space-y-3">
              <p
                className="text-[10px] font-semibold uppercase tracking-widest text-center"
                style={{ color: "rgba(255,255,255,0.28)" }}
              >
                Mode
              </p>
              <div className="flex items-center justify-center gap-2">
                <button
                  onClick={() => setQuizMode('choice')}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all"
                  style={quizMode === 'choice'
                    ? {
                        background: "rgba(255,255,255,0.08)",
                        border: "1px solid rgba(206,255,0,0.55)",
                        color: "rgba(255,255,255,0.90)",
                      }
                    : {
                        background: "rgba(255,255,255,0.05)",
                        border: "1px solid rgba(255,255,255,0.10)",
                        color: "rgba(255,255,255,0.38)",
                      }}
                >
                  <Trophy className="w-3.5 h-3.5" />
                  Multiple Choice
                </button>
                <button
                  onClick={() => setQuizMode('recall')}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all"
                  style={quizMode === 'recall'
                    ? {
                        background: "rgba(255,255,255,0.08)",
                        border: "1px solid rgba(206,255,0,0.55)",
                        color: "rgba(255,255,255,0.90)",
                      }
                    : {
                        background: "rgba(255,255,255,0.05)",
                        border: "1px solid rgba(255,255,255,0.10)",
                        color: "rgba(255,255,255,0.38)",
                      }}
                >
                  <Keyboard className="w-3.5 h-3.5" />
                  Active Recall
                </button>
              </div>
              <p
                className="text-xs text-center"
                style={{ color: "rgba(255,255,255,0.28)" }}
              >
                {quizMode === 'recall'
                  ? "Type the English meaning from memory — no hints."
                  : `${difficulty.showPinyinInQuiz ? "Pinyin shown" : "No pinyin"}`}
              </p>
            </div>

            {/* Timer toggle — dark glass pill, no amber */}
            <button
              onClick={() => setTimerEnabled(t => !t)}
              className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all"
              style={timerEnabled
                ? {
                    background: "rgba(255,255,255,0.08)",
                    border: "1px solid rgba(206,255,0,0.45)",
                    color: "rgba(255,255,255,0.82)",
                  }
                : {
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.10)",
                    color: "rgba(255,255,255,0.36)",
                  }}
            >
              <Timer className="w-3.5 h-3.5" />
              {timerEnabled ? `Timer on · ${TIMER_SECONDS}s per question` : "Timer off"}
            </button>

            {/* CTA — lime fill, dark navy text, 50px pill */}
            <button
              onClick={startQuiz}
              className="w-full font-bold py-4 text-sm tracking-wide transition-opacity hover:opacity-90 active:opacity-80"
              style={{
                background: "#CEFF00",
                color: "#111820",
                borderRadius: "50px",
              }}
            >
              Ring the Bell
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (gameState === 'end') {
    const percentage = Math.round((score / QUESTIONS_PER_ROUND) * 100);
    const message = percentage === 100 ? "Wolf of Wall Street" : percentage >= 80 ? "Bull Market" : "Margin Call";
    const isNewBest = bestSnapshot?.isNew ?? false;
    const displayBest = bestSnapshot?.best ?? score;

    return (
      <div className="max-w-lg mx-auto flex flex-col items-center pt-10 sm:pt-16 text-center gap-5">
        <div className="text-6xl font-serif font-bold text-primary">
          {score}<span className="text-3xl text-muted-foreground">/{QUESTIONS_PER_ROUND}</span>
        </div>
        <div>
          <h2 className="text-xl font-serif font-bold mb-1">{message}</h2>
          <p className="text-muted-foreground text-sm">Win rate: {percentage}%</p>
          <p className="text-xs text-muted-foreground/60 mt-1">{quizMode === 'recall' ? "Active recall mode" : "Multiple choice mode"}</p>
          {isNewBest && score > 0 && (
            <p className="text-xs font-semibold mt-2 text-primary">New personal best!</p>
          )}
          {!isNewBest && displayBest > 0 && (
            <p className="text-xs text-muted-foreground/60 mt-1">Personal best: {displayBest}/{QUESTIONS_PER_ROUND}</p>
          )}
        </div>

        {missedWords.length > 0 && (
          <div
            className="w-full overflow-hidden rounded-2xl"
            style={{
              background: "rgba(255,255,255,0.07)",
              backdropFilter: "blur(16px)",
              WebkitBackdropFilter: "blur(16px)",
              border: "1px solid rgba(255,255,255,0.10)",
            }}
          >
            <button
              onClick={() => setShowMissed(s => !s)}
              className="w-full flex items-center justify-between px-5 py-3 text-sm font-semibold transition-opacity hover:opacity-80"
              style={{ color: "rgba(255,255,255,0.80)" }}
            >
              <span>{missedWords.length} word{missedWords.length !== 1 ? "s" : ""} to revisit</span>
              {showMissed
                ? <ChevronUp className="w-4 h-4" style={{ color: "rgba(255,255,255,0.40)" }} />
                : <ChevronDown className="w-4 h-4" style={{ color: "rgba(255,255,255,0.40)" }} />}
            </button>
            {showMissed && (
              <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
                {missedWords.map(w => (
                  <div
                    key={w.id}
                    className="flex items-center justify-between px-5 py-3"
                    style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}
                  >
                    <span className="text-2xl font-serif font-bold" style={{ color: "#CEFF00" }}>{w.chinese}</span>
                    <div className="text-right">
                      <p className="text-sm font-medium" style={{ color: "rgba(255,255,255,0.88)" }}>{w.english}</p>
                      <p className="text-xs" style={{ color: "rgba(255,255,255,0.40)" }}>{w.pinyin}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        <button
          onClick={startQuiz}
          className="flex items-center gap-2 font-bold px-6 py-3 rounded-xl transition-opacity hover:opacity-90 text-sm"
          style={{ background: "#CEFF00", color: "#111820" }}
        >
          <RefreshCcw className="w-4 h-4" /> Try Again
        </button>
      </div>
    );
  }

  const currentQ = questions[currentQuestionIndex];
  const progressPct = (currentQuestionIndex / QUESTIONS_PER_ROUND) * 100;
  const timerPct = (timeLeft / TIMER_SECONDS) * 100;

  return (
    <div className="max-w-xl mx-auto space-y-3 md:space-y-6">
      <div>
        <div className="flex justify-between items-center mb-2 text-sm">
          <span className="text-muted-foreground">Question {currentQuestionIndex + 1} of {QUESTIONS_PER_ROUND}</span>
          <div className="flex items-center gap-3">
            {timerEnabled && !isAnswered && (
              <span className={cn("text-xs font-bold tabular-nums", timeLeft <= 5 ? "text-red-500" : "text-muted-foreground")}>
                {timeLeft}s
              </span>
            )}
            <span className="font-semibold text-primary">{score} correct</span>
          </div>
        </div>
        <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
          <div className="h-full rounded-full transition-all duration-500" style={{ width: `${progressPct}%`, background: "#CEFF00" }} />
        </div>
        {timerEnabled && !isAnswered && (
          <div className="w-full h-0.5 bg-muted rounded-full overflow-hidden mt-1">
            <div
              className={cn("h-full rounded-full transition-all duration-1000 ease-linear", timeLeft <= 5 ? "bg-red-500" : "bg-primary/60")}
              style={{ width: `${timerPct}%` }}
            />
          </div>
        )}
      </div>

      <div
        className="relative overflow-hidden rounded-2xl p-10 flex flex-col items-center text-center"
        style={{
          background: "rgba(255,255,255,0.07)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          border: "1px solid rgba(255,255,255,0.10)",
          boxShadow: "0 1px 0 0 rgba(255,255,255,0.08) inset, 0 8px 32px rgba(0,0,0,0.28)",
        }}
      >
        <div
          className="font-serif font-bold mb-3 cursor-pointer hover:opacity-80 transition-opacity select-none leading-none"
          style={{ color: "rgba(255,255,255,0.96)", fontSize: chineseCharFontSize(currentQ.word.chinese) }}
          onClick={() => speak(currentQ.word.chinese)}
          title="Click to hear pronunciation"
        >{currentQ.word.chinese}</div>
        {difficulty.showPinyinInQuiz && quizMode === 'choice' && (
          <p style={{ color: "rgba(206,255,0,0.75)" }}>{currentQ.word.pinyin}</p>
        )}
        {quizMode === 'recall' && (
          <p className="text-xs mt-1" style={{ color: "rgba(255,255,255,0.32)" }}>Type the English meaning below</p>
        )}
      </div>

      {quizMode === 'choice' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {currentQ.options.map((option, idx) => {
            const isSelected = selectedAnswer === option;
            const isCorrect = option === currentQ.word.english;
            const baseStyle: React.CSSProperties = {
              background: "rgba(255,255,255,0.07)",
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
              borderColor: "rgba(255,255,255,0.12)",
              color: "rgba(255,255,255,0.88)",
            };
            const correctStyle: React.CSSProperties = {
              background: "rgba(206,255,0,0.10)",
              borderColor: "rgba(206,255,0,0.55)",
              color: "rgba(206,255,0,0.95)",
            };
            const wrongStyle: React.CSSProperties = {
              background: "rgba(239,68,68,0.10)",
              borderColor: "rgba(239,68,68,0.55)",
              color: "rgba(239,100,100,0.95)",
            };
            const fadedStyle: React.CSSProperties = {
              background: "rgba(255,255,255,0.04)",
              borderColor: "rgba(255,255,255,0.06)",
              color: "rgba(255,255,255,0.28)",
            };
            const selectedStyle: React.CSSProperties = {
              background: "rgba(206,255,0,0.08)",
              borderColor: "rgba(206,255,0,0.40)",
              color: "rgba(255,255,255,0.92)",
            };
            let tileStyle = baseStyle;
            if (isAnswered) {
              if (isCorrect) tileStyle = correctStyle;
              else if (isSelected) tileStyle = wrongStyle;
              else tileStyle = fadedStyle;
            } else if (isSelected) {
              tileStyle = selectedStyle;
            }
            return (
              <button
                key={idx}
                disabled={isAnswered}
                onClick={() => handleAnswer(option)}
                className={cn("p-4 text-sm font-medium rounded-xl border-2 transition-all text-left flex items-center justify-between gap-2", isAnswered && isCorrect && popKey === option ? "animate-lime-pulse" : "")}
                style={tileStyle}
              >
                <span>{option}</span>
                {isAnswered && isCorrect && <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: "rgba(206,255,0,0.90)" }} />}
                {isAnswered && isSelected && !isCorrect && <XCircle className="w-4 h-4 shrink-0" style={{ color: "rgba(239,100,100,0.90)" }} />}
              </button>
            );
          })}
        </div>
      ) : (
        <div className="space-y-3">
          <div
            className={cn("flex items-center gap-2 rounded-xl overflow-hidden transition-all", isCorrectTyped && popKey === "__recall__" ? "animate-lime-pulse" : "")}
            style={{
              border: isAnswered
                ? isCorrectTyped
                  ? "1.5px solid rgba(206,255,0,0.55)"
                  : "1.5px solid rgba(239,68,68,0.55)"
                : "1.5px solid rgba(255,255,255,0.14)",
              background: "rgba(255,255,255,0.07)",
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
            }}
          >
            <input
              ref={inputRef}
              autoFocus
              type="text"
              value={typedAnswer}
              onChange={e => setTypedAnswer(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && !isAnswered && handleRecallSubmit()}
              disabled={isAnswered}
              placeholder="Type the English meaning..."
              className="flex-1 bg-transparent px-4 py-3.5 text-sm focus:outline-none"
              style={{ color: "rgba(255,255,255,0.88)", caretColor: "#CEFF00" }}
            />
            {isAnswered && (
              isCorrectTyped
                ? <CheckCircle2 className="w-5 h-5 mr-3 shrink-0" style={{ color: "rgba(206,255,0,0.90)" }} />
                : <XCircle className="w-5 h-5 mr-3 shrink-0" style={{ color: "rgba(239,100,100,0.90)" }} />
            )}
          </div>
          {isAnswered && !isCorrectTyped && (
            <div
              className="rounded-xl px-4 py-2.5 text-sm font-medium"
              style={{
                background: "rgba(206,255,0,0.08)",
                border: "1px solid rgba(206,255,0,0.30)",
                color: "rgba(206,255,0,0.90)",
              }}
            >
              Correct: <span className="font-bold">{currentQ.word.english}</span>
            </div>
          )}
          {!isAnswered && (
            <button
              onClick={handleRecallSubmit}
              disabled={!typedAnswer.trim()}
              className="w-full py-3 font-bold rounded-xl transition-opacity hover:opacity-90 disabled:opacity-30 disabled:cursor-not-allowed text-sm"
              style={{ background: "#CEFF00", color: "#111820" }}
            >
              Submit
            </button>
          )}
        </div>
      )}

      {isAnswered && (
        <div className="flex justify-end">
          <button
            onClick={nextQuestion}
            className="flex items-center gap-2 font-bold px-6 py-2.5 rounded-xl transition-opacity hover:opacity-90 text-sm"
            style={{ background: "#CEFF00", color: "#111820" }}
          >
            {currentQuestionIndex < QUESTIONS_PER_ROUND - 1 ? "Next" : "See Results"}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
