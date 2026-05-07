import { useState } from "react";
import { Link } from "wouter";
import { useProgress } from "@/hooks/use-progress";
import { BookOpen, Trophy, Library, ArrowRight, MessageSquare, Sparkles, Flame, BrainCircuit, Music, Users, Terminal, Volume2, X, ChevronDown } from "lucide-react";
import { useDifficulty } from "@/hooks/use-difficulty";
import { ProgressVisual } from "@/components/progress-visual";
import { vocabularyData } from "@/data/vocabulary";
import { simulationsData } from "@/data/simulations";
import { useSpeech } from "@/hooks/use-speech";

// ── Fine financial data grid — 12px ruling, CSS background ───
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


function buildDemoActivity() {
  const activity: Record<string, { words: number; phrases: number }> = {};
  const pattern = [5,0,3,8,2,0,4,6,1,3,0,0,7,4,2,0,5,3,0,6,8,2,0,4,0,3,1,5,0,2,4,0,0,6,3,1,0,0,4,2,0,5,7,0,3,0,2,1,0,4,6,0,3,5,0,2,0,0,4,3,1,0,6,0,2,4,0,5,3,1,4,0,2,6,0,3,5,2,0,4,1,0,6,3,2,5,0,4,0,3,2,1,0,5,4,3,0,2,4,1,0,6,3,0,2];
  pattern.forEach((count, i) => {
    const d = new Date(Date.now() - (104 - i) * 86400000).toISOString().split("T")[0];
    if (count > 0) activity[d] = { words: count, phrases: Math.floor(count / 3) };
  });
  const today = new Date().toISOString().split("T")[0];
  activity[today] = { words: 3, phrases: 1 };
  return activity;
}

const dayIndex = Math.floor(Date.now() / 86400000);
const wordOfDay = vocabularyData[dayIndex % vocabularyData.length];

function getGreeting(): string {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 18) return "Good afternoon";
  return "Good evening";
}

const HEADLINES = [
  <>The best in the room<br />never stop learning.</>,
  <>Shanghai fluency.<br />Wolf-mode thinking.</>,
  <>Speak the room.<br />Close the deal.</>,
  <>Mandarin is the edge.<br />Use it.</>,
  <>The offer doesn't wait.<br />Neither should you.</>,
  <>One language.<br />Two continents.</>,
  <>Learn what your<br />competition skips.</>,
];
const todayHeadline = HEADLINES[dayIndex % HEADLINES.length];

export default function Home() {
  const { progress, progressPercentage, totalWords, totalPhrases } = useProgress();
  const { level } = useDifficulty();
  const { speak } = useSpeech();
  const [wodOpen, setWodOpen] = useState(false);
  const [showWodDetails, setShowWodDetails] = useState(false);

  const phrasePercentage = Math.round((progress.knownPhrases.length / totalPhrases) * 100) || 0;
  const isFirstVisit = progress.knownWords.length === 0 && progress.knownPhrases.length === 0;
  const difficultyLabel = ["Recruit", "Analyst", "Wolf"][level - 1];

  const displayVocabPct = isFirstVisit ? 28 : progressPercentage;
  const displayPhrasePct = isFirstVisit ? 32 : phrasePercentage;
  const displayKnownWords = isFirstVisit ? 28 : progress.knownWords.length;
  const displayKnownPhrases = isFirstVisit ? 8 : progress.knownPhrases.length;
  const displayStreak = isFirstVisit ? 7 : progress.streakDays;
  const displayActivity = isFirstVisit ? buildDemoActivity() : progress.dailyActivity;

  const gameModes = [
    { title: "Flashcards", description: "Learn terms one at a time with pinyin, notes, and example sentences.", icon: BookOpen, href: "/flashcards", recommended: isFirstVisit, char: "词" },
    { title: "Review",     description: "Spaced repetition cards that surface what you need to see most.", icon: BrainCircuit, href: "/review",     char: "习" },
    { title: "Quiz",       description: "Multiple choice. The harder the difficulty, the more traps.", icon: Trophy,      href: "/quiz",       char: "问" },
    { title: "Tones",      description: "Practice identifying the four tones across the full vocabulary.", icon: Music,       href: "/tones",      char: "音" },
    { title: "Match",      description: "Race to pair every Chinese term with its English meaning.", icon: Library,     href: "/match",      char: "配" },
    { title: "Phrases",    description: "Master real boardroom sentences broken down character by character.", icon: MessageSquare, href: "/phrases",  char: "句" },
    { title: "Practice",   description: `Simulated deal conversations across ${simulationsData.length} real-world finance scenarios.`, icon: Users, href: "/simulations", char: "练" },
    { title: "Dictionary", description: `Browse all ${totalWords} terms and ${totalPhrases} phrases, sorted and searchable.`, icon: Terminal, href: "/words", char: "典" },
  ];

  const isStreakActive = progress.streakDays > 0;

  return (
    <div className="max-w-3xl md:max-w-5xl mx-auto space-y-6 md:space-y-10 short:space-y-4">

      {/* ── Hero — frosted glass bubble ─────────────────────────────── */}
      <div
        className="relative overflow-hidden rounded-2xl px-7 pt-9 pb-11 md:px-12 md:pt-12 md:pb-14 short:px-5 short:pt-4 short:pb-6"
        style={{
          background: "linear-gradient(145deg, rgba(255,255,255,0.76) 0%, rgba(222,233,248,0.58) 55%, rgba(200,218,245,0.44) 100%)",
          backdropFilter: "blur(36px)",
          WebkitBackdropFilter: "blur(36px)",
          border: "1px solid rgba(255,255,255,0.68)",
          boxShadow: [
            "inset 0 1.5px 0 rgba(255,255,255,0.95)",
            "inset 0 -1px 0 rgba(180,200,230,0.18)",
            "0 0 0 1px rgba(255,255,255,0.20)",
            "0 0 55px rgba(255,255,255,0.18)",
            "0 0 110px rgba(130,180,255,0.11)",
            "0 16px 56px rgba(0,0,0,0.28)",
          ].join(", "),
        }}
      >

        {/* Bubble specular — top-left light catch */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse 72% 55% at 28% -8%, rgba(255,255,255,0.52) 0%, transparent 65%)",
            borderRadius: "inherit",
          }}
        />

        {/* Lime accent glow — bottom-right corner, deliberate accent */}
        <div
          className="absolute pointer-events-none"
          style={{
            bottom: "-14px",
            right: "8px",
            width: "165px",
            height: "68px",
            background: "radial-gradient(ellipse, rgba(200,241,53,0.12) 0%, transparent 70%)",
            filter: "blur(16px)",
          }}
        />

        {/* 財 watermark */}
        <div
          className="absolute right-[-4px] top-1/2 -translate-y-1/2 pointer-events-none select-none font-bold leading-none"
          style={{ fontSize: "clamp(80px, 25vw, 260px)", color: "rgba(30,45,61,0.06)" }}
        >
          財
        </div>

        {/* Status indicator — lime dot = data / status only */}
        <div className="relative flex items-center gap-2.5 mb-6 short:mb-3">
          <span
            className="w-2 h-2 rounded-full shrink-0"
            style={{ background: "#CEFF00", boxShadow: "0 0 8px rgba(206,255,0,0.65)" }}
          />
          <span
            className="text-[10px] font-semibold uppercase tracking-[0.16em]"
            style={{ color: "rgba(30,45,61,0.55)" }}
          >
            {difficultyLabel} · ICY Terminal
          </span>
        </div>

        {/* Greeting */}
        <p
          className="relative mb-3 short:mb-2 font-semibold"
          style={{ fontSize: "clamp(15px, 2vw, 18px)", color: "rgba(30,45,61,0.55)" }}
        >
          {getGreeting()}, Ivan.
        </p>

        {/* Editorial headline — 40–48px bold, left-aligned */}
        <h1
          className="relative font-extrabold leading-[1.04] tracking-tight short:!text-2xl"
          style={{
            fontSize: "clamp(30px, 5vw, 48px)",
            color: "#1A1A1A",
            maxWidth: "540px",
          }}
        >
          {todayHeadline}
        </h1>

        {/* Subtitle — site description + optional streak context */}
        <p
          className="relative mt-4 short:mt-2 leading-relaxed text-sm short:text-xs max-w-sm"
          style={{ color: "rgba(30,45,61,0.45)" }}
        >
          {!isFirstVisit && progress.streakDays > 0
            ? `${progress.streakDays}-day streak · `
            : ""}Your corporate Mandarin learning terminal.
        </p>

        {/* CTA — solid lime pill */}
        <Link
          href="/flashcards"
          className="cta-lime mt-8 short:mt-4 text-sm font-bold cursor-pointer select-none"
          style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "#CEFF00", color: "#111820", borderRadius: "50px", padding: "10px 20px" } as React.CSSProperties}
        >
          <Sparkles className="w-3.5 h-3.5" />
          Start with Flashcards
        </Link>
      </div>

      {/* ── Streak — slightly darker glass, inset highlight for depth layering */}
      <div
        className="glass-card rounded-2xl px-6 py-5 flex items-center gap-5"
        style={{
          background: "linear-gradient(145deg, rgba(255,255,255,0.09) 0%, rgba(255,255,255,0.02) 100%)",
          boxShadow: "inset 0 1px 0 rgba(255,255,255,0.12)",
        }}
      >
        <Flame
          className="w-7 h-7 shrink-0"
          style={{ color: isStreakActive ? "#CEFF00" : "rgba(255,255,255,0.22)", filter: isStreakActive ? "drop-shadow(0 0 6px rgba(206,255,0,0.45))" : undefined }}
        />
        <div>
          <div className="flex items-baseline gap-2 leading-none">
            <span
              className="font-extrabold leading-none tabular-nums"
              style={{
                fontSize: "4.5rem",
                color: isStreakActive ? "rgba(255,255,255,0.94)" : "rgba(255,255,255,0.28)",
                lineHeight: 1,
              }}
            >
              {progress.streakDays}
            </span>
            <span className="text-base font-medium text-muted-foreground">day streak</span>
          </div>
          <p className="text-xs text-muted-foreground mt-1.5">
            {isStreakActive ? "Keep going — study something today." : "Complete any activity to start your streak."}
          </p>
        </div>
      </div>

      {/* ── Progress visual ───────────────────────────────── */}
      <ProgressVisual
        vocabPct={displayVocabPct}
        phrasePct={displayPhrasePct}
        knownWords={displayKnownWords}
        totalWords={totalWords}
        knownPhrases={displayKnownPhrases}
        totalPhrases={totalPhrases}
        streakDays={displayStreak}
        dailyActivity={displayActivity}
        isDemo={isFirstVisit}
      />

      {/* ── Word of the Day — dark frosted glass card ─────────────────── */}
      <button
        onClick={() => setWodOpen(true)}
        className="w-full text-left relative overflow-hidden rounded-[20px] group transition-all hover:border-white/20"
        style={{
          background: "linear-gradient(145deg, rgba(255,255,255,0.11) 0%, rgba(255,255,255,0.04) 100%), rgba(96,112,128,0.22)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          border: "1px solid rgba(255,255,255,0.10)",
        }}
      >
        <GridOverlay />
        {/* 財 character watermark — lime-tinted */}
        <div
          aria-hidden="true"
          className="absolute pointer-events-none select-none font-serif font-bold leading-none"
          style={{ fontSize: "9rem", color: "rgba(200,241,53,0.12)", right: "-1rem", bottom: "-1.5rem" }}
        >
          財
        </div>
        <div className="relative flex items-center justify-between px-5 pt-4 pb-2">
          <p className="text-[10px] font-semibold text-white/40 uppercase tracking-[0.14em]">Word of the Day</p>
          <p className="text-[10px] text-white/25">
            {new Date().toLocaleDateString("en-US", { month: "short", day: "numeric" })}
          </p>
        </div>
        <div className="relative px-5 pb-5 flex items-center gap-4">
          {/* Character tile — lime glow */}
          <div
            className="rounded-xl flex items-center justify-center shrink-0"
            style={{
              minWidth: "3.5rem", minHeight: "3.5rem", padding: "6px 8px",
              background: "rgba(200,241,53,0.15)",
              border: "1px solid rgba(200,241,53,0.30)",
              boxShadow: "0 0 18px rgba(206,255,0,0.18), 0 0 6px rgba(206,255,0,0.09)",
            }}
          >
            <span
              className="font-serif font-bold text-primary leading-none text-center"
              style={{
                whiteSpace: "nowrap",
                fontSize:
                  wordOfDay.chinese.length <= 2 ? "1.4rem" :
                  wordOfDay.chinese.length === 3 ? "1.1rem" :
                  wordOfDay.chinese.length === 4 ? "0.9rem" :
                  wordOfDay.chinese.length === 5 ? "0.72rem" :
                  "0.6rem",
              }}
            >
              {wordOfDay.chinese}
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-bold text-white/88">{wordOfDay.english}</p>
            <p className="text-sm text-white/45 mt-0.5">{wordOfDay.pinyin}</p>
            <p className="text-xs mt-0.5 truncate text-white/30">
              {wordOfDay.notes.split('.')[0]}.
            </p>
          </div>
          <ArrowRight
            className="w-4 h-4 shrink-0 transition-colors group-hover:text-primary"
            style={{ color: "rgba(255,255,255,0.22)" }}
          />
        </div>
      </button>

      {/* ── Word of the Day modal ─────────────────────────────────────────── */}
      {wodOpen && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4"
          style={{ background: "rgba(0,0,0,0.7)" }}
          onClick={() => { setWodOpen(false); setShowWodDetails(false); }}
        >
          <div
            className="w-full max-w-md rounded-2xl overflow-hidden glass-card"
            onClick={e => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 pt-5 pb-3">
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">Word of the Day</p>
              <button onClick={() => { setWodOpen(false); setShowWodDetails(false); }} className="text-muted-foreground hover:text-foreground transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Character + info */}
            <div className="px-6 pb-4 flex items-center gap-5">
              <div
                className="rounded-2xl flex items-center justify-center shrink-0"
                style={{ width: "5rem", height: "5rem", background: "rgba(200,241,53,0.15)", border: "1px solid rgba(200,241,53,0.30)" }}
              >
                <span
                  className="font-serif font-bold leading-none text-center px-1 text-primary"
                  style={{
                    whiteSpace: "nowrap",
                    fontSize:
                      wordOfDay.chinese.length <= 2 ? "2.2rem" :
                      wordOfDay.chinese.length === 3 ? "1.5rem" :
                      wordOfDay.chinese.length === 4 ? "1.1rem" :
                      wordOfDay.chinese.length === 5 ? "0.88rem" :
                      "0.72rem",
                  }}
                >
                  {wordOfDay.chinese}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xl font-bold text-foreground">{wordOfDay.english}</p>
                <p className="text-base text-muted-foreground mt-0.5">{wordOfDay.pinyin}</p>
                <span className="inline-block mt-1 text-[10px] font-semibold uppercase tracking-wider glass-pill px-2 py-0.5 rounded-full">
                  {wordOfDay.category}
                </span>
              </div>
              <button
                onClick={() => speak(wordOfDay.chinese)}
                className="shrink-0 w-9 h-9 rounded-xl flex items-center justify-center hover:opacity-80 transition-opacity bg-primary/10 border border-primary/20 text-primary"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>

            {/* Collapsible details toggle */}
            <div className="px-6 mb-4">
              <button
                className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
                onClick={() => setShowWodDetails(s => !s)}
              >
                <ChevronDown
                  className="w-3.5 h-3.5 transition-transform duration-200"
                  style={{ transform: showWodDetails ? "rotate(180deg)" : "rotate(0deg)" }}
                />
                {showWodDetails ? "Hide notes & example" : "Show notes & example"}
              </button>
            </div>

            {showWodDetails && (
              <>
                {/* Notes */}
                <div className="mx-6 mb-4 rounded-xl p-4 space-y-1" style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.10)" }}>
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-2">Notes</p>
                  <p className="text-sm text-foreground leading-relaxed">{wordOfDay.notes}</p>
                </div>

                {/* Example sentence */}
                <div className="mx-6 mb-5 rounded-xl p-4 space-y-1.5" style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.10)" }}>
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-2">Example</p>
                  <p className="text-sm text-foreground">{wordOfDay.example}</p>
                  <p className="text-xs text-muted-foreground">{wordOfDay.examplePinyin}</p>
                  <p className="text-xs text-muted-foreground/70">{wordOfDay.exampleEnglish}</p>
                </div>
              </>
            )}

            {/* CTA */}
            <div className="px-6 pb-6">
              <Link
                href={`/flashcards?word=${wordOfDay.id}`}
                onClick={() => { setWodOpen(false); setShowWodDetails(false); }}
                className="block w-full text-center font-semibold py-3 rounded-xl transition-opacity hover:opacity-90 text-primary-foreground text-sm bg-primary"
              >
                Study this word in Flashcards
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* ── Mode cards — desktop only (mobile uses bottom nav) ───────────── */}
      <div className="hidden md:block relative">
        {/* Radial bloom behind the entire grid */}
        <div
          aria-hidden="true"
          className="absolute pointer-events-none"
          style={{
            inset: "-60px",
            background: "radial-gradient(ellipse 80% 70% at 50% 50%, rgba(180,200,230,0.13) 0%, transparent 70%)",
            zIndex: 0,
          }}
        />
        <div className="relative mb-4" style={{ zIndex: 1 }}>
          <span
            className="glass-pill text-[10px] font-semibold uppercase tracking-widest px-3 py-1 rounded-full"
            style={{ borderColor: "rgba(255,255,255,0.14)" }}
          >
            Study Modes
          </span>
        </div>
        <div className="relative grid grid-cols-2 gap-3" style={{ zIndex: 1 }}>
          {gameModes.map((mode) => (
            <Link
              key={mode.href}
              href={mode.href}
              className="relative overflow-hidden rounded-[20px] p-5 flex items-start gap-4 transition-all group hover:border-white/20"
              style={{
                background: "linear-gradient(145deg, rgba(255,255,255,0.24) 0%, rgba(255,255,255,0.12) 100%), rgba(96,112,128,0.40)",
                backdropFilter: "blur(20px)",
                WebkitBackdropFilter: "blur(20px)",
                border: mode.recommended
                  ? "1px solid rgba(206,255,0,0.40)"
                  : "1px solid rgba(255,255,255,0.18)",
                boxShadow: "inset 0 1px 0 rgba(255,255,255,0.26), 0 2px 4px rgba(0,0,0,0.18), 0 12px 28px rgba(0,0,0,0.32), 0 32px 64px rgba(0,0,0,0.22)",
              }}
            >
              <GridOverlay />
              {/* Topic character watermark — lime-tinted */}
              <div
                aria-hidden="true"
                className="absolute pointer-events-none select-none font-serif font-bold leading-none"
                style={{ fontSize: "7.5rem", color: "rgba(200,241,53,0.08)", right: "-0.75rem", bottom: "-1.25rem" }}
              >
                {mode.char}
              </div>
              {/* Lime status dot for recommended */}
              {mode.recommended && (
                <span
                  className="absolute top-3.5 right-3.5 w-2 h-2 rounded-full z-10"
                  style={{ background: "#CEFF00", boxShadow: "0 0 6px rgba(206,255,0,0.60)" }}
                />
              )}
              {/* Lime-tinted glass icon circle */}
              <div
                className="relative w-9 h-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5"
                style={{
                  background: "rgba(200,241,53,0.12)",
                  border: "1px solid rgba(200,241,53,0.25)",
                }}
              >
                <mode.icon
                  className="w-4 h-4"
                  style={{ color: "#CEFF00" }}
                />
              </div>
              <div className="relative flex-1 min-w-0 pr-5">
                <h3 className="font-bold text-white/88">{mode.title}</h3>
                <p className="text-sm text-white/45 mt-0.5 leading-relaxed">{mode.description}</p>
              </div>
              <ArrowRight
                className="absolute bottom-5 right-4 w-4 h-4 transition-all group-hover:text-primary"
                style={{ color: "rgba(255,255,255,0.18)" }}
              />
            </Link>
          ))}
        </div>
      </div>

      {/* ── Mobile-only study modes grid ─────────────────────────────────── */}
      <div className="md:hidden relative">
        {/* Radial bloom behind the entire grid */}
        <div
          aria-hidden="true"
          className="absolute pointer-events-none"
          style={{
            inset: "-40px",
            background: "radial-gradient(ellipse 90% 80% at 50% 50%, rgba(180,200,230,0.13) 0%, transparent 70%)",
            zIndex: 0,
          }}
        />
        <div className="relative mb-3" style={{ zIndex: 1 }}>
          <span
            className="glass-pill text-[10px] font-semibold uppercase tracking-widest px-3 py-1 rounded-full"
            style={{ borderColor: "rgba(255,255,255,0.14)" }}
          >
            Study Modes
          </span>
        </div>
        <div className="relative grid grid-cols-2 gap-3" style={{ zIndex: 1 }}>
          {gameModes.map((mode) => (
            <Link
              key={mode.href}
              href={mode.href}
              className="relative overflow-hidden rounded-[20px] p-4 flex items-start gap-3 transition-all group hover:border-white/20"
              style={{
                background: "linear-gradient(145deg, rgba(255,255,255,0.24) 0%, rgba(255,255,255,0.12) 100%), rgba(96,112,128,0.40)",
                backdropFilter: "blur(20px)",
                WebkitBackdropFilter: "blur(20px)",
                border: mode.recommended
                  ? "1px solid rgba(206,255,0,0.40)"
                  : "1px solid rgba(255,255,255,0.18)",
                boxShadow: "inset 0 1px 0 rgba(255,255,255,0.26), 0 2px 4px rgba(0,0,0,0.18), 0 12px 28px rgba(0,0,0,0.32), 0 32px 64px rgba(0,0,0,0.22)",
              }}
            >
              <GridOverlay />
              {/* Topic character watermark — lime-tinted */}
              <div
                aria-hidden="true"
                className="absolute pointer-events-none select-none font-serif font-bold leading-none"
                style={{ fontSize: "6rem", color: "rgba(200,241,53,0.08)", right: "-0.5rem", bottom: "-1rem" }}
              >
                {mode.char}
              </div>
              {mode.recommended && (
                <span
                  className="absolute top-2.5 right-2.5 w-1.5 h-1.5 rounded-full z-10"
                  style={{ background: "#CEFF00", boxShadow: "0 0 5px rgba(206,255,0,0.60)" }}
                />
              )}
              {/* Lime-tinted glass icon circle */}
              <div
                className="relative w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
                style={{
                  background: "rgba(200,241,53,0.12)",
                  border: "1px solid rgba(200,241,53,0.25)",
                }}
              >
                <mode.icon
                  className="w-4 h-4"
                  style={{ color: "#CEFF00" }}
                />
              </div>
              <div className="relative min-w-0 flex-1">
                <h3 className="font-bold text-white/88 text-sm">{mode.title}</h3>
                <p className="text-[11px] text-white/40 leading-snug mt-0.5 line-clamp-2">{mode.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <p className="text-xs text-muted-foreground/60 text-center pb-2">
        325 vocab cards · 75 phrases · 3 difficulty levels, all in your browser with no account needed.
      </p>
    </div>
  );
}
