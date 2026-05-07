import { useState } from "react";
import { useSRS, SRSRating } from "@/hooks/use-srs";
import { useDifficulty } from "@/hooks/use-difficulty";
import { useSpeech } from "@/hooks/use-speech";
import { SpeakButton } from "@/components/speak-button";
import { cn, chineseCharFontSize } from "@/lib/utils";
import { BrainCircuit, CheckCheck, RefreshCcw } from "lucide-react";

type CardState = "front" | "back";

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

// Directional light source — brightens top-left, darkens bottom-right
function LightSource() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none select-none"
      style={{
        background: "linear-gradient(135deg, rgba(255,255,255,0.09) 0%, transparent 45%, rgba(0,0,0,0.12) 100%)",
      }}
    />
  );
}

const RATING_CONFIG: {
  rating: SRSRating;
  label: string;
  sub: string;
  border: string;
  bg: string;
  color: string;
}[] = [
  {
    rating: "again",
    label: "Again",
    sub: "reset streak",
    border: "rgba(239,68,68,0.55)",
    bg: "rgba(239,68,68,0.08)",
    color: "rgba(239,100,100,0.95)",
  },
  {
    rating: "hard",
    label: "Hard",
    sub: "streak kept ↓",
    border: "rgba(251,146,60,0.55)",
    bg: "rgba(251,146,60,0.08)",
    color: "rgba(251,160,80,0.95)",
  },
  {
    rating: "good",
    label: "Good",
    sub: "streak kept",
    border: "rgba(96,165,250,0.55)",
    bg: "rgba(96,165,250,0.08)",
    color: "rgba(120,180,255,0.95)",
  },
  {
    rating: "easy",
    label: "Easy",
    sub: "streak kept ↑",
    border: "rgba(206,255,0,0.55)",
    bg: "rgba(206,255,0,0.08)",
    color: "rgba(206,255,0,0.95)",
  },
];

export default function Review() {
  const { dueWords, rateCard } = useSRS();
  const { difficulty } = useDifficulty();
  const { speak } = useSpeech();
  const SESSION_CAP = 25;
  const [queue, setQueue] = useState(() =>
    [...dueWords].sort(() => Math.random() - 0.5).slice(0, SESSION_CAP)
  );
  const [cardState, setCardState] = useState<CardState>("front");
  const [sessionDone, setSessionDone] = useState(0);
  const [finished, setFinished] = useState(false);

  const current = queue[0];

  const handleRate = (rating: SRSRating) => {
    if (!current) return;
    rateCard(current.id, rating);
    const next = queue.slice(1);
    if (rating === "again" && next.length > 0) {
      const reinsert = Math.min(3, next.length);
      next.splice(reinsert, 0, current);
    }
    setQueue(next);
    setSessionDone(s => s + 1);
    setCardState("front");
    if (next.length === 0) setFinished(true);
  };

  const restart = () => {
    setQueue([...dueWords].sort(() => Math.random() - 0.5).slice(0, SESSION_CAP));
    setCardState("front");
    setSessionDone(0);
    setFinished(false);
  };

  if (dueWords.length === 0 || finished) {
    return (
      <div className="max-w-lg mx-auto flex flex-col items-center pt-12 sm:justify-center sm:min-h-[60vh] sm:pt-0 text-center gap-6">
        <div className="w-16 h-16 bg-green-500/10 border border-green-500/30 rounded-xl flex items-center justify-center">
          <CheckCheck className="w-8 h-8 text-green-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-2">All caught up</h2>
          <p className="text-muted-foreground text-sm">
            {sessionDone > 0
              ? `You reviewed ${sessionDone} card${sessionDone !== 1 ? "s" : ""} this session.`
              : "No cards are due for review right now."}
          </p>
          <p className="text-xs text-muted-foreground/60 mt-1">
            {dueWords.length > 0
              ? `${dueWords.length} more card${dueWords.length !== 1 ? "s" : ""} still due — tap Review Again for another batch.`
              : "Come back tomorrow — your next batch will be waiting."}
          </p>
        </div>
        <button
          onClick={restart}
          className="flex items-center gap-2 bg-primary text-primary-foreground font-semibold px-6 py-2.5 rounded-lg hover:bg-primary/90 transition-colors text-sm"
        >
          <RefreshCcw className="w-4 h-4" />
          Review Again
        </button>
      </div>
    );
  }

  const pct = Math.round((sessionDone / (sessionDone + queue.length)) * 100);

  return (
    <div className="max-w-xl mx-auto flex flex-col gap-3 md:gap-5 min-h-[calc(100dvh-120px)] justify-center">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <BrainCircuit className="w-5 h-5" style={{ color: "#CEFF00" }} />
          <h1
            className="text-xl font-bold"
            style={{ color: "rgba(255,255,255,0.85)" }}
          >
            Spaced Review
          </h1>
        </div>
        <div className="flex items-baseline gap-1">
          <span
            className="font-extrabold tabular-nums"
            style={{ fontSize: "1.1rem", color: "#CEFF00" }}
          >
            {queue.length}
          </span>
          <span
            className="text-sm font-medium"
            style={{ color: "rgba(255,255,255,0.38)" }}
          >
            remaining
          </span>
        </div>
      </div>

      {/* Progress bar — dark glass track, lime fill */}
      <div
        className="w-full overflow-hidden"
        style={{
          height: "4px",
          borderRadius: "4px",
          background: "rgba(255,255,255,0.08)",
        }}
      >
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${pct}%`, background: "#CEFF00" }}
        />
      </div>

      {/* Front card — 28px radius + directional light */}
      {cardState === "front" && (
        <div
          className="relative overflow-hidden p-10 flex flex-col items-center text-center cursor-pointer min-h-[260px] justify-center glass-card transition-all hover:border-white/20"
          style={{
            borderRadius: 28,
            border: "1px solid rgba(255,255,255,0.10)",
            boxShadow: "inset 0 1px 0 rgba(255,255,255,0.12), 0 20px 40px rgba(0,0,0,0.30)",
          }}
          onClick={() => setCardState("back")}
        >
          <GridOverlay />
          <LightSource />
          <div
            className="relative font-serif font-bold mb-3 hover:opacity-80 transition-opacity select-none leading-none cursor-pointer"
            style={{ color: "rgba(255,255,255,1.0)", fontSize: chineseCharFontSize(current.chinese) }}
            onClick={e => { e.stopPropagation(); speak(current.chinese); }}
            title="Click to hear pronunciation"
          >
            {current.chinese}
          </div>
          {difficulty.showPinyinOnFlashcardFront && (
            <p
              className="relative text-base font-medium"
              style={{ color: "rgba(206,255,0,0.75)" }}
            >
              {current.pinyin}
            </p>
          )}
          <p
            className="relative text-xs mt-6"
            style={{ color: "rgba(255,255,255,0.26)" }}
          >
            Tap to reveal
          </p>
        </div>
      )}

      {/* Back card — 28px radius + directional light + lime pinyin */}
      {cardState === "back" && (
        <div
          className="relative overflow-hidden p-8 flex flex-col items-center text-center min-h-[260px] justify-center space-y-4 glass-card cursor-pointer transition-all hover:border-white/20"
          style={{
            borderRadius: 28,
            border: "1px solid rgba(206,255,0,0.28)",
            boxShadow: "inset 0 1px 0 rgba(255,255,255,0.12), 0 20px 40px rgba(0,0,0,0.30)",
          }}
          onClick={() => setCardState("front")}
        >
          <GridOverlay />
          <LightSource />

          {/* Flip-back hint */}
          <p
            className="absolute top-4 right-4 text-[10px] select-none"
            style={{ color: "rgba(255,255,255,0.22)" }}
          >
            Tap to flip
          </p>

          {/* Character + speak */}
          <div className="relative flex items-center gap-2">
            <div
              className="text-4xl font-serif font-bold select-none leading-none"
              style={{ color: "rgba(255,255,255,1.0)" }}
            >
              {current.chinese}
            </div>
            <SpeakButton text={current.chinese} size="sm" />
          </div>

          {/* Pinyin — lime */}
          <p
            className="relative text-sm font-medium"
            style={{ color: "rgba(206,255,0,0.80)" }}
          >
            {current.pinyin}
          </p>

          {/* Divider */}
          <div
            className="relative w-8 h-px"
            style={{ background: "rgba(255,255,255,0.14)" }}
          />

          {/* English */}
          <div
            className="relative text-2xl font-bold"
            style={{ color: "rgba(255,255,255,0.92)" }}
          >
            {current.english}
          </div>

          {/* Inset glass example sub-panel */}
          <div
            className="relative rounded-xl p-4 w-full text-left space-y-1.5"
            style={{
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <div className="flex items-start justify-between gap-2">
              <p className="text-sm" style={{ color: "rgba(255,255,255,0.75)" }}>
                {current.example}
              </p>
              <SpeakButton text={current.example} size="sm" className="shrink-0 mt-0.5" />
            </div>
            <p className="text-xs" style={{ color: "rgba(255,255,255,0.38)" }}>
              {current.examplePinyin}
            </p>
            <p className="text-xs" style={{ color: "rgba(255,255,255,0.30)" }}>
              {current.exampleEnglish}
            </p>
          </div>
        </div>
      )}

      {/* Rating pills — always visible, activate after reveal */}
      <div
        className="grid grid-cols-4 gap-2 transition-opacity duration-300"
        style={{ opacity: cardState === "back" ? 1 : 0.28, pointerEvents: cardState === "back" ? "auto" : "none" }}
      >
        {RATING_CONFIG.map(({ rating, label, sub }) => (
          <button
            key={rating}
            onClick={() => handleRate(rating)}
            className="flex flex-col items-center gap-0.5 py-3 px-2 rounded-xl text-sm font-semibold transition-all hover:opacity-80 active:scale-95"
            style={cardState === "back"
              ? (rating === "easy"
                  ? { background: "#CEFF00", border: "1.5px solid rgba(206,255,0,0.6)", color: "#0D1B2A", boxShadow: "0 1px 6px rgba(0,0,0,0.08)" }
                  : { background: "#FFFFFF", border: "1.5px solid rgba(30,45,61,0.12)", color: "#1A2A3A", boxShadow: "0 1px 6px rgba(0,0,0,0.06)" })
              : { background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.10)", color: "rgba(255,255,255,0.55)", borderRadius: "12px" }
            }
          >
            <span>{label}</span>
            <span className="text-[10px] font-normal" style={{ opacity: 0.62 }}>{sub}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
