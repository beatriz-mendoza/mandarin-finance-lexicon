import { useState } from "react";
import { simulationsData, type Simulation, type SimTurn } from "@/data/simulations";
import { SpeakButton } from "@/components/speak-button";
import { ArrowLeft, ChevronRight, Users, Briefcase, TrendingUp, BookOpen } from "lucide-react";
import { cn } from "@/lib/utils";

type SimRating = 'fluent' | 'ok' | 'struggled';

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
          "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px)",
          "linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
        ].join(", "),
        backgroundSize: "40px 40px",
      }}
    />
  );
}


// ── Tier badge — glass pill with lime-tinted border ────────────
function DiffBadge({ level }: { level: string }) {
  return (
    <span
      className="text-[10px] font-semibold px-2.5 py-0.5 rounded-full uppercase tracking-widest"
      style={{ background: "#F0F2F4", color: "#1A2A3A" }}
    >
      {level}
    </span>
  );
}

// ── Scenario picker ────────────────────────────────────────────
function ScenarioPicker({ onSelect }: { onSelect: (s: Simulation) => void }) {
  const icons = [TrendingUp, Briefcase, BookOpen, TrendingUp, Briefcase, Users];
  return (
    <div className="max-w-4xl mx-auto space-y-3 md:space-y-6">
      <div>
        <h1 className="text-xl font-serif font-bold text-primary mb-1">Practice Simulations</h1>
        <p className="text-sm text-muted-foreground">
          Role-play real finance conversations in Mandarin. Read the English, think it through, then reveal and practice the Chinese.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {simulationsData.map((sim, i) => {
          const Icon = icons[i % icons.length];
          const exchangeCount = sim.turns.filter(t => t.speaker === "client").length;
          return (
            <button
              key={sim.id}
              onClick={() => onSelect(sim)}
              className="group text-left relative overflow-hidden glass-card rounded-3xl p-5 flex flex-col gap-3 transition-all hover:border-white/20"
            >
              {/* Icon + badge row */}
              <div className="relative flex items-start justify-between gap-3">
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: "rgba(200,241,53,0.12)", border: "1px solid rgba(200,241,53,0.25)" }}
                >
                  <Icon className="w-4 h-4" style={{ color: "#CEFF00" }} />
                </div>
                <DiffBadge level={sim.difficulty} />
              </div>

              {/* Title + subtitle */}
              <div className="relative flex-1">
                <h3 className="font-bold text-foreground text-base leading-snug">{sim.title}</h3>
                <p className="text-sm text-muted-foreground mt-1 leading-relaxed">{sim.subtitle}</p>
              </div>

              {/* Footer: tags + exchange hero number */}
              <div
                className="relative flex items-end justify-between pt-3 gap-4"
                style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}
              >
                {/* Tags as glass pills */}
                <div className="flex flex-wrap gap-1.5">
                  {sim.tags.slice(0, 2).map(t => (
                    <span
                      key={t}
                      className="glass-pill text-[10px] px-2 py-0.5 rounded-full"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Exchange count — hero number, large scale, bottom-right */}
                <div className="text-right shrink-0">
                  <div
                    className="font-extrabold leading-none tabular-nums"
                    style={{ fontSize: "2.25rem", color: "#CEFF00" }}
                  >
                    {exchangeCount}
                  </div>
                  <div
                    className="text-[9px] font-semibold uppercase tracking-widest mt-0.5"
                    style={{ color: "rgba(255,255,255,0.32)" }}
                  >
                    exchanges
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ── Client message bubble ──────────────────────────────────────
function ClientBubble({ turn }: { turn: SimTurn }) {
  const [showChinese, setShowChinese] = useState(false);
  return (
    <div className="flex items-start gap-3 max-w-[88%]">
      {/* Avatar */}
      <div
        className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-0.5"
        style={{
          background: "rgba(255,255,255,0.07)",
          border: "1px solid rgba(255,255,255,0.12)",
        }}
      >
        <Users className="w-3.5 h-3.5" style={{ color: "rgba(255,255,255,0.45)" }} />
      </div>

      <div className="space-y-1.5">
        {/* Bubble */}
        <div
          className="relative overflow-hidden glass-card rounded-2xl rounded-tl-sm px-4 py-3 space-y-2"
        >
          <p className="relative text-sm text-foreground leading-relaxed">{turn.english}</p>
          {showChinese && (
            <div
              className="relative pt-2 space-y-1"
              style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}
            >
              <div className="flex items-start gap-2">
                <p
                  className="text-sm font-serif leading-relaxed flex-1"
                  style={{ color: "#CEFF00" }}
                >
                  {turn.chinese}
                </p>
                <SpeakButton text={turn.chinese} size="sm" className="shrink-0 mt-0.5" />
              </div>
              <p className="text-xs text-muted-foreground">{turn.pinyin}</p>
            </div>
          )}
        </div>

        <button
          onClick={() => setShowChinese(v => !v)}
          className="text-[11px] ml-1 transition-colors"
          style={{ color: "rgba(255,255,255,0.35)" }}
          onMouseEnter={e => (e.currentTarget.style.color = "rgba(255,255,255,0.70)")}
          onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.35)")}
        >
          {showChinese ? "Hide Chinese" : "Show Chinese"}
        </button>
      </div>
    </div>
  );
}

// ── User response bubble ───────────────────────────────────────
const RATING_CONFIG: { rating: SimRating; label: string; border: string; bg: string }[] = [
  { rating: 'fluent',    label: 'Fluent',    border: 'rgba(206,255,0,0.55)',  bg: 'rgba(206,255,0,0.07)' },
  { rating: 'ok',        label: 'Managed',   border: 'rgba(96,165,250,0.55)', bg: 'rgba(96,165,250,0.07)' },
  { rating: 'struggled', label: 'Struggled', border: 'rgba(239,68,68,0.55)',  bg: 'rgba(239,68,68,0.07)' },
];

function UserBubble({ turn, isActive, onRated }: { turn: SimTurn; isActive: boolean; onRated: (r: SimRating) => void }) {
  const [revealed, setRevealed] = useState(false);
  const [hasRated, setHasRated] = useState(false);

  return (
    <div className="flex items-start gap-3 max-w-[90%] ml-auto flex-row-reverse">
      {/* Avatar */}
      <div
        className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-0.5"
        style={{
          background: "rgba(206,255,0,0.10)",
          border: "1px solid rgba(206,255,0,0.25)",
        }}
      >
        <span className="text-xs font-bold" style={{ color: "#CEFF00" }}>你</span>
      </div>

      <div className="space-y-1.5 flex-1">
        {/* English prompt bubble */}
        <div
          className="relative overflow-hidden glass-card rounded-2xl rounded-tr-sm px-4 py-3"
        >
          <p
            className="relative text-[10px] font-semibold uppercase tracking-widest mb-2"
            style={{ color: "rgba(255,255,255,0.32)" }}
          >
            What you need to say
          </p>
          <p className="relative text-sm text-foreground leading-relaxed italic">"{turn.english}"</p>
        </div>

        {/* Reveal or revealed */}
        {!revealed ? (
          <div className="flex justify-end">
            <button
              onClick={() => isActive && setRevealed(true)}
              className={cn(
                "glass-pill text-xs font-medium px-3 py-1.5 rounded-full transition-all",
                !isActive && "opacity-30 cursor-not-allowed"
              )}
              style={isActive ? { borderColor: "rgba(206,255,0,0.40)" } : {}}
            >
              {isActive ? "Reveal Mandarin Response" : "Complete earlier turns first"}
            </button>
          </div>
        ) : (
          <div
            className="relative overflow-hidden glass-card rounded-2xl rounded-tr-sm px-4 py-3 space-y-3"
            style={{ borderColor: "rgba(206,255,0,0.22)" }}
          >
            <div className="relative flex items-start gap-2">
              <p
                className="text-base font-serif leading-relaxed flex-1"
                style={{ color: "#CEFF00" }}
              >
                {turn.chinese}
              </p>
              <SpeakButton text={turn.chinese} size="sm" className="shrink-0 mt-0.5" />
            </div>
            <p className="relative text-xs text-muted-foreground leading-relaxed">{turn.pinyin}</p>

            {turn.keyPhrases && turn.keyPhrases.length > 0 && (
              <div
                className="relative pt-3"
                style={{ borderTop: "1px solid rgba(206,255,0,0.12)" }}
              >
                <p
                  className="text-[10px] font-semibold uppercase tracking-widest mb-2"
                  style={{ color: "rgba(255,255,255,0.32)" }}
                >
                  Key Phrases
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                  {turn.keyPhrases.map((kp) => (
                    <div
                      key={kp.chinese}
                      className="glass-pill flex items-center gap-2 rounded-xl px-2.5 py-1.5"
                    >
                      <div className="flex items-center gap-1.5 flex-1 min-w-0">
                        <span className="font-serif font-bold text-sm shrink-0" style={{ color: "#CEFF00" }}>
                          {kp.chinese}
                        </span>
                        <span className="text-[10px] text-muted-foreground truncate">{kp.pinyin}</span>
                      </div>
                      <span className="text-[10px] text-muted-foreground shrink-0 text-right">{kp.english}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Self-rating */}
            {!hasRated ? (
              <div
                className="relative pt-3"
                style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}
              >
                <p
                  className="text-[10px] font-semibold uppercase tracking-widest mb-2 text-center"
                  style={{ color: "rgba(255,255,255,0.28)" }}
                >
                  How did you do?
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {RATING_CONFIG.map(({ rating, label, border, bg }) => (
                    <button
                      key={rating}
                      onClick={() => { setHasRated(true); onRated(rating); }}
                      className="py-2.5 px-2 rounded-xl text-xs font-semibold transition-all hover:opacity-80"
                      style={{ background: bg, border: `1.5px solid ${border}`, color: "rgba(255,255,255,0.82)" }}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="relative pt-2 text-center">
                <p className="text-[10px]" style={{ color: "rgba(255,255,255,0.28)" }}>Rated — continuing…</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// ── Active simulation view ─────────────────────────────────────
function SimulationView({ sim, onBack }: { sim: Simulation; onBack: () => void }) {
  const [completedTurns, setCompletedTurns] = useState(0);
  const [turnRatings, setTurnRatings] = useState<Record<number, SimRating>>({});
  const [restartKey, setRestartKey] = useState(0);
  const visibleTurns = sim.turns.slice(0, completedTurns + 1);
  const isFinished = completedTurns >= sim.turns.length;

  function isUserTurnActive(index: number) {
    return index === completedTurns && sim.turns[index]?.speaker === "user";
  }

  function advance() {
    if (completedTurns < sim.turns.length) {
      setCompletedTurns(p => p + 1);
    }
  }

  function handleRate(turnIndex: number, rating: SimRating) {
    setTurnRatings(prev => ({ ...prev, [turnIndex]: rating }));
    setTimeout(advance, 400);
  }

  const userTurnsDone = sim.turns.slice(0, completedTurns).filter(t => t.speaker === "user").length;
  const totalUserTurns = sim.turns.filter(t => t.speaker === "user").length;

  return (
    <div className="max-w-2xl mx-auto flex flex-col gap-4">
      {/* Header */}
      <div className="flex items-center gap-3">
        <button
          onClick={onBack}
          className="glass-pill w-8 h-8 flex items-center justify-center rounded-xl transition-opacity hover:opacity-80"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div className="flex-1 min-w-0">
          <h1 className="text-base font-serif font-bold text-primary truncate">{sim.title}</h1>
          <div className="flex items-center gap-2 mt-0.5">
            <span className="text-xs text-muted-foreground">{sim.userRole} → {sim.clientRole}</span>
            <DiffBadge level={sim.difficulty} />
          </div>
        </div>
        <div className="text-right shrink-0">
          <div
            className="font-extrabold leading-none tabular-nums"
            style={{ fontSize: "1.5rem", color: "rgba(255,255,255,0.80)" }}
          >
            {userTurnsDone}/{totalUserTurns}
          </div>
          <div
            className="text-[9px] uppercase tracking-widest"
            style={{ color: "rgba(255,255,255,0.30)" }}
          >
            turns
          </div>
        </div>
      </div>

      {/* Scenario brief */}
      <div
        className="relative overflow-hidden glass-card rounded-2xl px-4 py-3"
      >
        <p
          className="relative text-[10px] font-semibold uppercase tracking-widest mb-1.5"
          style={{ color: "rgba(255,255,255,0.32)" }}
        >
          Scenario
        </p>
        <p className="relative text-sm text-foreground leading-relaxed">{sim.scenario}</p>
      </div>

      {/* Conversation */}
      <div className="space-y-4">
        {visibleTurns.map((turn, i) => (
          turn.speaker === "client"
            ? <ClientBubble key={`${restartKey}-${i}`} turn={turn} />
            : <UserBubble key={`${restartKey}-${i}`} turn={turn} isActive={isUserTurnActive(i)} onRated={(r) => handleRate(i, r)} />
        ))}
      </div>

      {/* Progress actions — client turn only; user turn advances via self-rating */}
      {!isFinished && sim.turns[completedTurns]?.speaker === "client" && (
        <div className="pt-2">
          <button
            onClick={advance}
            className="w-full glass-pill py-3 rounded-2xl text-sm font-medium hover:opacity-80 transition-opacity flex items-center justify-center gap-2"
            style={{ borderColor: "rgba(255,255,255,0.25)" }}
          >
            <ChevronRight className="w-4 h-4" />
            Next
          </button>
        </div>
      )}

      {/* Completion */}
      {isFinished && (
        <div
          className="relative overflow-hidden glass-card rounded-3xl px-5 py-6 text-center space-y-3"
          style={{ borderColor: "rgba(206,255,0,0.25)" }}
        >
          <div
            className="relative w-10 h-10 rounded-full flex items-center justify-center mx-auto"
            style={{ background: "rgba(206,255,0,0.12)", border: "1px solid rgba(206,255,0,0.30)" }}
          >
            <span className="text-lg" style={{ color: "#CEFF00" }}>✓</span>
          </div>
          <p className="relative font-bold text-foreground text-lg">Simulation Complete</p>
          <p className="relative text-sm text-muted-foreground">
            You practiced {totalUserTurns} responses across {totalUserTurns + sim.turns.filter(t => t.speaker === "client").length} turns.
          </p>

          {/* Rating breakdown */}
          {Object.keys(turnRatings).length > 0 && (() => {
            const allRatings = Object.values(turnRatings);
            const fluent = allRatings.filter(r => r === 'fluent').length;
            const ok = allRatings.filter(r => r === 'ok').length;
            const struggled = allRatings.filter(r => r === 'struggled').length;
            return (
              <div className="relative grid grid-cols-3 gap-2 text-center">
                {[
                  { label: 'Fluent', count: fluent, color: '#CEFF00' },
                  { label: 'Managed', count: ok, color: 'rgba(96,165,250,0.90)' },
                  { label: 'Struggled', count: struggled, color: 'rgba(239,68,68,0.80)' },
                ].map(({ label, count, color }) => (
                  <div key={label} className="rounded-xl py-2" style={{ background: "rgba(255,255,255,0.06)" }}>
                    <div className="text-xl font-bold tabular-nums" style={{ color }}>{count}</div>
                    <div className="text-[9px] font-semibold uppercase tracking-widest mt-0.5" style={{ color: "rgba(255,255,255,0.35)" }}>{label}</div>
                  </div>
                ))}
              </div>
            );
          })()}

          {Object.values(turnRatings).some(r => r === 'struggled') && (
            <p className="relative text-xs" style={{ color: "rgba(255,255,255,0.38)" }}>
              Review the key phrases you struggled with in Cards or Review mode.
            </p>
          )}

          <div className="relative flex flex-col sm:flex-row gap-2 pt-1">
            <button
              onClick={() => { setCompletedTurns(0); setTurnRatings({}); setRestartKey(k => k + 1); }}
              className="flex-1 glass-pill py-2.5 rounded-2xl text-sm font-medium hover:opacity-80 transition-opacity"
            >
              Restart Simulation
            </button>
            <button
              onClick={onBack}
              className="flex-1 glass-pill py-2.5 rounded-2xl text-sm font-medium hover:opacity-80 transition-opacity"
              style={{ borderColor: "rgba(206,255,0,0.38)" }}
            >
              Choose Another
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ── Page root ──────────────────────────────────────────────────
export default function Simulations() {
  const [active, setActive] = useState<Simulation | null>(null);

  return (
    <>
      <GridOverlay />
      {active
        ? <SimulationView sim={active} onBack={() => setActive(null)} />
        : <ScenarioPicker onSelect={setActive} />
      }
    </>
  );
}
