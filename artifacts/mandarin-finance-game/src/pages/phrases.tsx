import { useState, useMemo, useEffect } from "react";
import { phrasesData } from "@/data/phrases";
import { useProgress } from "@/hooks/use-progress";
import { useDifficulty } from "@/hooks/use-difficulty";
import { useSpeech } from "@/hooks/use-speech";
import { usePhraseSRS } from "@/hooks/use-phrase-srs";
import { ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";
import { SpeakButton } from "@/components/speak-button";
import { ScrollableChips } from "@/components/scrollable-chips";
import { cn } from "@/lib/utils";

// ── Subtle page grid overlay ───────────────────────────────────
function GridOverlay() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        backgroundImage: [
          "linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px)",
          "linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)",
        ].join(", "),
        backgroundSize: "40px 40px",
      }}
    />
  );
}

// ── Context badge — frosted glass + lime border ────────────────
function ContextBadge({ label }: { label: string }) {
  return (
    <span
      className="text-[10px] font-semibold px-2.5 py-0.5 rounded-full uppercase tracking-widest"
      style={{
        background: "rgba(255,255,255,0.08)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        border: "1px solid rgba(200,241,53,0.60)",
        color: "#CEFF00",
      }}
    >
      {label}
    </span>
  );
}

export default function Phrases() {
  const { progress, markPhraseKnown, markPhraseStillLearning } = useProgress();
  const { difficulty } = useDifficulty();
  const { speak } = useSpeech();
  const { ratePhrase } = usePhraseSRS();
  const [glowKnown, setGlowKnown] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isRevealed, setIsRevealed] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState<string>("All");

  const difficultyAllowed = useMemo(() => {
    if (difficulty.level === 1) return ["Recruit"];
    if (difficulty.level === 2) return ["Recruit", "Analyst"];
    return ["Recruit", "Analyst", "Wolf"];
  }, [difficulty.level]);

  const difficultyFiltered = useMemo(() =>
    phrasesData.filter(p => difficultyAllowed.includes(p.difficulty)),
    [difficultyAllowed]
  );

  const categories = useMemo(() => ["All", ...Array.from(new Set(difficultyFiltered.map(p => p.context)))], [difficultyFiltered]);
  const filteredPhrases = useMemo(() => {
    const phrases = categoryFilter === "All" ? difficultyFiltered : difficultyFiltered.filter(p => p.context === categoryFilter);
    return [...phrases].sort(() => Math.random() - 0.5);
  }, [categoryFilter, difficultyFiltered]);
  const currentPhrase = filteredPhrases[currentIndex] ?? filteredPhrases[0];

  // Guard: if difficulty changes and shrinks the list, clamp the index back to 0
  useEffect(() => {
    if (filteredPhrases.length > 0 && currentIndex >= filteredPhrases.length) {
      setCurrentIndex(0);
    }
  }, [filteredPhrases, currentIndex]);

  useEffect(() => {
    if (isRevealed && currentPhrase) {
      const t = setTimeout(() => speak(currentPhrase.chinese), 200);
      return () => clearTimeout(t);
    }
  }, [isRevealed, currentPhrase?.id]);

  const handleNext = () => {
    setIsRevealed(false);
    setTimeout(() => setCurrentIndex((prev) => (prev + 1) % filteredPhrases.length), 150);
  };
  const handlePrev = () => {
    setIsRevealed(false);
    setTimeout(() => setCurrentIndex((prev) => (prev - 1 + filteredPhrases.length) % filteredPhrases.length), 150);
  };
  const handleKnown = () => {
    if (currentPhrase) {
      markPhraseKnown(currentPhrase.id);
      ratePhrase(currentPhrase.id, 'easy');
    }
    if (navigator.vibrate) navigator.vibrate(40);
    setGlowKnown(true);
    setTimeout(() => { setGlowKnown(false); handleNext(); }, 600);
  };
  const handleLearning = () => {
    if (currentPhrase) {
      markPhraseStillLearning(currentPhrase.id);
      ratePhrase(currentPhrase.id, 'again');
    }
    handleNext();
  };

  if (filteredPhrases.length === 0) return null;
  const isKnown = currentPhrase ? progress.knownPhrases.includes(currentPhrase.id) : false;

  return (
    <>
      <GridOverlay />

      <div className="relative z-10 max-w-2xl mx-auto flex flex-col gap-4 md:gap-6">

        {/* Page heading */}
        <div>
          <h1 className="text-xl font-serif font-bold text-primary mb-1">Boardroom Intel</h1>
          <p className="text-sm text-muted-foreground">
            {difficultyFiltered.length} phrase{difficultyFiltered.length !== 1 ? "s" : ""} · {difficulty.level === 1 ? "Recruit" : difficulty.level === 2 ? "Analyst" : "Wolf"} tier
          </p>
        </div>

        {/* Category chips — backdrop-blur, All = lime fill */}
        <ScrollableChips>
          {categories.map(c => {
            const isActive = categoryFilter === c;
            return (
              <button
                key={c}
                onClick={() => { setCategoryFilter(c); setCurrentIndex(0); setIsRevealed(false); }}
                className="shrink-0 px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap transition-all"
                style={isActive ? {
                  background: "#CEFF00",
                  color: "#111820",
                  border: "1px solid transparent",
                } : {
                  background: "rgba(255,255,255,0.07)",
                  backdropFilter: "blur(12px)",
                  WebkitBackdropFilter: "blur(12px)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  color: "rgba(255,255,255,0.62)",
                }}
              >
                {c}
              </button>
            );
          })}
        </ScrollableChips>

        {/* ── English prompt card ── */}
        <div
          className="relative overflow-hidden rounded-3xl px-5 py-6"
          style={{
            background: "linear-gradient(145deg, rgba(255,255,255,0.11) 0%, rgba(255,255,255,0.04) 100%), rgba(96,112,128,0.22)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            border: "1px solid rgba(255,255,255,0.11)",
            boxShadow: "0 8px 36px rgba(36,48,64,0.55), inset 0 1px 0 rgba(255,255,255,0.08)",
          }}
        >
          {/* Top row */}
          <div className="relative flex items-center justify-between mb-4">
            <p
              className="text-[10px] font-semibold uppercase tracking-widest"
              style={{ color: "rgba(255,255,255,0.40)" }}
            >
              What to say
            </p>
            <div className="flex items-center gap-2">
              {isKnown && (
                <div
                  className="w-5 h-5 rounded-full flex items-center justify-center"
                  style={{ background: "rgba(206,255,0,0.12)", border: "1px solid rgba(206,255,0,0.30)" }}
                >
                  <span className="text-[10px]" style={{ color: "#CEFF00" }}>✓</span>
                </div>
              )}
              <ContextBadge label={currentPhrase.context} />
            </div>
          </div>

          {/* English phrase */}
          <p
            className="relative text-base leading-relaxed italic mb-5"
            style={{ color: "rgba(255,255,255,0.92)" }}
          >
            "{currentPhrase.english}"
          </p>

          {/* Reveal Chinese — full-width solid lime CTA */}
          {!isRevealed && (
            <button
              onClick={() => setIsRevealed(true)}
              className="w-full font-semibold text-sm py-3 rounded-2xl transition-all hover:opacity-90 active:opacity-75"
              style={{
                background: "#CEFF00",
                color: "#111820",
              }}
            >
              Reveal Chinese
            </button>
          )}
        </div>

        {/* ── Chinese reveal card ── */}
        <div className={cn("overflow-hidden transition-all duration-300", isRevealed ? "max-h-[32rem] opacity-100" : "max-h-0 opacity-0")}>
          <div
            className="relative overflow-hidden rounded-3xl px-5 py-6 space-y-4"
            style={{
              background: "linear-gradient(145deg, rgba(255,255,255,0.11) 0%, rgba(255,255,255,0.04) 100%), rgba(96,112,128,0.22)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
              border: "1px solid rgba(206,255,0,0.28)",
              boxShadow: "0 8px 36px rgba(36,48,64,0.55), inset 0 1px 0 rgba(255,255,255,0.08)",
            }}
          >
            {/* Chinese + speak */}
            <div className="relative flex items-start gap-3">
              <p
                className="text-4xl font-serif font-bold leading-snug flex-1 cursor-pointer hover:opacity-80 transition-opacity select-none"
                style={{ color: "#CEFF00" }}
                onClick={() => speak(currentPhrase.chinese)}
                title="Click to hear pronunciation"
              >
                {currentPhrase.chinese}
              </p>
              <SpeakButton text={currentPhrase.chinese} size="md" className="shrink-0 mt-1" />
            </div>

            {/* Pinyin */}
            <div className="relative">
              {difficulty.showPinyinInPhrase ? (
                <p className="text-sm text-muted-foreground">{currentPhrase.pinyin}</p>
              ) : (
                <p className="text-xs" style={{ color: "rgba(255,255,255,0.28)" }}>
                  pinyin hidden — Wolf mode
                </p>
              )}
            </div>

            {/* Breakdown */}
            {currentPhrase.breakdown && (
              <div
                className="relative pt-3"
                style={{ borderTop: "1px solid rgba(206,255,0,0.14)" }}
              >
                <p
                  className="text-[10px] font-semibold uppercase tracking-widest mb-2"
                  style={{ color: "rgba(255,255,255,0.32)" }}
                >
                  Breakdown
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {currentPhrase.breakdown}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* ── Navigation + actions ── */}
        <div className="space-y-3">
          {/* Prev / counter / next */}
          <div
            className="flex items-center justify-between rounded-2xl px-4 py-2"
            style={{
              background: "rgba(255,255,255,0.07)",
              backdropFilter: "blur(16px)",
              WebkitBackdropFilter: "blur(16px)",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <button
              onClick={handlePrev}
              className="w-9 h-9 flex items-center justify-center rounded-xl transition-opacity hover:opacity-80"
              style={{ color: "rgba(255,255,255,0.55)" }}
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex items-baseline gap-1">
              <span
                className="font-extrabold tabular-nums leading-none"
                style={{ fontSize: "3rem", color: "rgba(255,255,255,0.90)", lineHeight: 1 }}
              >
                {currentIndex + 1}
              </span>
              <span
                className="text-sm"
                style={{ color: "rgba(255,255,255,0.32)" }}
              >
                / {filteredPhrases.length}
              </span>
            </div>
            <button
              onClick={handleNext}
              className="w-9 h-9 flex items-center justify-center rounded-xl transition-opacity hover:opacity-80"
              style={{ color: "rgba(255,255,255,0.55)" }}
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* SRS action buttons */}
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={handleLearning}
              className="py-3 px-4 flex items-center justify-center gap-2 font-medium text-sm rounded-2xl transition-opacity hover:opacity-80"
              style={{
                background: "rgba(255,255,255,0.07)",
                backdropFilter: "blur(12px)",
                WebkitBackdropFilter: "blur(12px)",
                border: "1px solid rgba(255,255,255,0.10)",
                color: "rgba(255,255,255,0.70)",
              }}
            >
              <RotateCcw className="w-4 h-4" />
              Review Again
            </button>
            <button
              onClick={handleKnown}
              className={cn("py-3 px-4 flex items-center justify-center gap-2 font-bold text-sm rounded-2xl transition-all hover:opacity-90 active:opacity-75", glowKnown ? "animate-lime-pulse" : "")}
              style={{
                background: "#CEFF00",
                color: "#111820",
                border: "1px solid transparent",
              }}
            >
              ✓ Got It
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
