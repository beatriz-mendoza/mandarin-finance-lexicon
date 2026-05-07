import { useMemo, useState } from "react";
import { useLocation } from "wouter";
import { loadErrors, clearErrors } from "@/hooks/use-errors";
import { BarChart2, RefreshCcw, BookOpen, Zap } from "lucide-react";

const TONE_LABELS: Record<number, string> = {
  1: "1st tone (ā)",
  2: "2nd tone (á)",
  3: "3rd tone (ǎ)",
  4: "4th tone (à)",
};

const CARD_STYLE: React.CSSProperties = {
  background: "#FFFFFF",
  boxShadow: "0 2px 16px rgba(0,0,0,0.06)",
  borderRadius: "20px",
};

const SECTION_STYLE: React.CSSProperties = {
  background: "#FFFFFF",
  boxShadow: "0 2px 16px rgba(0,0,0,0.06)",
  borderRadius: "20px",
  overflow: "hidden",
};

function StatCard({ label, value, sub }: { label: string; value: string | number; sub?: string }) {
  return (
    <div className="flex flex-col gap-1 px-4 py-4" style={CARD_STYLE}>
      <div className="text-2xl font-extrabold tabular-nums" style={{ color: "#1A1A1A" }}>
        {value}
      </div>
      <div className="text-[11px] font-medium uppercase tracking-widest" style={{ color: "#6B7B8A" }}>
        {label}
      </div>
      {sub && (
        <div className="text-[10px]" style={{ color: "#9BAABB" }}>{sub}</div>
      )}
    </div>
  );
}

function AccuracyBar({ pct }: { pct: number }) {
  const barColor = pct >= 70 ? "#CEFF00" : pct >= 45 ? "#F97316" : "#EF4444";
  const textColor = pct >= 70 ? "#6B7B8A" : pct >= 45 ? "#F97316" : "#EF4444";
  return (
    <div className="flex items-center gap-2 flex-1">
      <div
        className="flex-1 h-1.5 rounded-full overflow-hidden"
        style={{ background: "#E5E8EC" }}
      >
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{ width: `${pct}%`, background: barColor }}
        />
      </div>
      <span className="text-xs font-semibold tabular-nums w-9 text-right" style={{ color: textColor }}>
        {pct}%
      </span>
    </div>
  );
}

const ALL_KEYS = [
  'wsm_errors_v2',
  'wsm_phrase_srs_v1',
  'wsm_srs_v1',
  'wsm_xp_v1',
  'wsm_quiz_best',
  'wsm_tones_best',
  'finance_chinese_progress',
  'finance_chinese_difficulty',
];

export default function Analytics() {
  const [, navigate] = useLocation();
  const [cleared, setCleared] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const records = useMemo(() => loadErrors(), []);

  function handleClear() {
    clearErrors();
    setCleared(true);
  }

  function handleResetAll() {
    if (!confirmReset) { setConfirmReset(true); return; }
    ALL_KEYS.forEach(k => { try { localStorage.removeItem(k); } catch {} });
    navigate("/");
    window.location.reload();
  }

  if (records.length === 0 || cleared) {
    return (
      <div className="max-w-lg mx-auto flex flex-col items-center pt-16 text-center gap-5">
        <div
          className="w-16 h-16 rounded-full flex items-center justify-center"
          style={{ background: "rgba(206,255,0,0.15)", border: "1px solid rgba(206,255,0,0.35)" }}
        >
          <BarChart2 className="w-8 h-8" style={{ color: "#7BAA00" }} />
        </div>
        <div>
          <h2 className="text-2xl font-bold mb-2" style={{ color: "#1A1A1A" }}>
            No data yet
          </h2>
          <p className="text-sm" style={{ color: "#6B7B8A" }}>
            Play Quiz or Tones to start tracking your accuracy. Your strengths and gaps will appear here.
          </p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => navigate("/quiz")}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all hover:opacity-80"
            style={{ background: "#CEFF00", color: "#0a1a2a" }}
          >
            <Zap className="w-4 h-4" /> Play Quiz
          </button>
          <button
            onClick={() => navigate("/tones")}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all hover:opacity-80"
            style={{
              background: "#FFFFFF",
              border: "1px solid #D8DCE0",
              color: "#1A1A1A",
              boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
            }}
          >
            Tone Drill
          </button>
        </div>
        <button
          onClick={handleResetAll}
          onMouseLeave={() => setConfirmReset(false)}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all mt-2"
          style={{
            background: confirmReset ? "rgba(239,68,68,0.10)" : "transparent",
            border: `1px solid ${confirmReset ? "rgba(239,68,68,0.45)" : "rgba(0,0,0,0.12)"}`,
            color: confirmReset ? "#DC2626" : "#9BAABB",
          }}
        >
          <RefreshCcw className="w-3.5 h-3.5" />
          {confirmReset ? "Tap again to confirm — this cannot be undone" : "Reset all progress"}
        </button>
      </div>
    );
  }

  const total = records.length;
  const correct = records.filter(e => e.ok).length;
  const accuracy = Math.round((correct / total) * 100);
  const uniqueWords = new Set(records.map(e => e.id)).size;

  const catMap: Record<string, { attempts: number; correct: number }> = {};
  for (const e of records) {
    if (!catMap[e.cat]) catMap[e.cat] = { attempts: 0, correct: 0 };
    catMap[e.cat].attempts++;
    if (e.ok) catMap[e.cat].correct++;
  }
  const categories = Object.entries(catMap)
    .filter(([, s]) => s.attempts >= 3)
    .map(([cat, s]) => ({ cat, ...s, pct: Math.round((s.correct / s.attempts) * 100) }))
    .sort((a, b) => a.pct - b.pct);

  const missMap: Record<number, { count: number; ch: string; en: string; py: string; cat: string }> = {};
  for (const e of records.filter(r => !r.ok)) {
    if (!missMap[e.id]) missMap[e.id] = { count: 0, ch: e.ch ?? '', en: e.en ?? '', py: e.py ?? '', cat: e.cat };
    missMap[e.id].count++;
  }
  const missed = Object.entries(missMap)
    .map(([id, v]) => ({ id: Number(id), ...v }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 8);

  const toneRecords = records.filter(e => e.m === 't' && e.tone != null);
  const toneMap: Record<number, { attempts: number; correct: number }> = {};
  for (const e of toneRecords) {
    const t = e.tone!;
    if (!toneMap[t]) toneMap[t] = { attempts: 0, correct: 0 };
    toneMap[t].attempts++;
    if (e.ok) toneMap[t].correct++;
  }
  const tones = [1, 2, 3, 4]
    .filter(t => toneMap[t] && toneMap[t].attempts > 0)
    .map(t => ({ tone: t, ...toneMap[t], pct: Math.round((toneMap[t].correct / toneMap[t].attempts) * 100) }));

  const quizTotal = records.filter(e => e.m === 'q').length;
  const tonesTotal = records.filter(e => e.m === 't').length;

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <BarChart2 className="w-5 h-5" style={{ color: "#CEFF00" }} />
          <h1 className="text-xl font-bold" style={{ color: "#1A1A1A" }}>
            Performance Analytics
          </h1>
        </div>
        <button
          onClick={handleClear}
          className="flex items-center gap-1.5 text-xs transition-colors"
          style={{ color: "#9BAABB" }}
          onMouseEnter={e => (e.currentTarget.style.color = "#6B7B8A")}
          onMouseLeave={e => (e.currentTarget.style.color = "#9BAABB")}
        >
          <RefreshCcw className="w-3 h-3" /> Clear data
        </button>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-3 gap-3">
        <StatCard label="Attempts" value={total} sub={`${quizTotal} quiz · ${tonesTotal} tones`} />
        <StatCard label="Accuracy" value={`${accuracy}%`} />
        <StatCard label="Words Seen" value={uniqueWords} />
      </div>

      {/* Category breakdown */}
      {categories.length > 0 && (
        <div style={SECTION_STYLE}>
          <div className="px-4 pt-4 pb-2">
            <p className="text-[10px] font-semibold uppercase tracking-widest" style={{ color: "#6B7B8A" }}>
              Accuracy by category
            </p>
          </div>
          <div className="divide-y" style={{ borderColor: "rgba(0,0,0,0.07)" }}>
            {categories.map(c => (
              <div key={c.cat} className="flex items-center gap-3 px-4 py-3">
                <span className="text-sm font-medium w-36 shrink-0 truncate" style={{ color: "#1A1A1A" }}>
                  {c.cat}
                </span>
                <AccuracyBar pct={c.pct} />
                <span className="text-[10px] tabular-nums shrink-0" style={{ color: "#9BAABB" }}>
                  {c.attempts} attempts
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Words to revisit */}
      {missed.length > 0 && (
        <div style={SECTION_STYLE}>
          <div className="px-4 pt-4 pb-2">
            <p className="text-[10px] font-semibold uppercase tracking-widest" style={{ color: "#6B7B8A" }}>
              Words to revisit
            </p>
          </div>
          <div className="divide-y" style={{ borderColor: "rgba(0,0,0,0.07)" }}>
            {missed.map(w => (
              <div key={w.id} className="flex items-center justify-between gap-4 px-4 py-3">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="text-2xl font-serif font-bold shrink-0" style={{ color: "#1A1A1A" }}>
                    {w.ch}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-medium truncate" style={{ color: "#1A1A1A" }}>
                      {w.en}
                    </p>
                    <p className="text-[11px] truncate" style={{ color: "#6B7B8A" }}>
                      {w.py}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className="text-xs tabular-nums" style={{ color: "#EF4444" }}>
                    {w.count}× missed
                  </span>
                  <button
                    onClick={() => navigate(`/flashcards?word=${w.id}`)}
                    className="flex items-center gap-1 text-[10px] font-semibold px-2.5 py-1.5 rounded-lg transition-all hover:opacity-80"
                    style={{
                      background: "#F5F6F8",
                      border: "1px solid #D8DCE0",
                      color: "#1A1A1A",
                    }}
                  >
                    <BookOpen className="w-3 h-3" /> Study
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tone accuracy */}
      {tones.length > 0 && (
        <div style={SECTION_STYLE}>
          <div className="px-4 pt-4 pb-2">
            <p className="text-[10px] font-semibold uppercase tracking-widest" style={{ color: "#6B7B8A" }}>
              Tone sensitivity
            </p>
          </div>
          <div className="divide-y" style={{ borderColor: "rgba(0,0,0,0.07)" }}>
            {tones.map(t => (
              <div key={t.tone} className="flex items-center gap-3 px-4 py-3">
                <span className="text-sm font-medium w-32 shrink-0" style={{ color: "#1A1A1A" }}>
                  {TONE_LABELS[t.tone]}
                </span>
                <AccuracyBar pct={t.pct} />
                <span className="text-[10px] tabular-nums shrink-0" style={{ color: "#9BAABB" }}>
                  {t.attempts} seen
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Reset all progress */}
      <div className="pt-2 pb-6 flex justify-center">
        <button
          onClick={handleResetAll}
          onMouseLeave={() => setConfirmReset(false)}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all"
          style={{
            background: confirmReset ? "rgba(239,68,68,0.10)" : "transparent",
            border: `1px solid ${confirmReset ? "rgba(239,68,68,0.45)" : "rgba(0,0,0,0.12)"}`,
            color: confirmReset ? "#DC2626" : "#9BAABB",
          }}
        >
          <RefreshCcw className="w-3.5 h-3.5" />
          {confirmReset ? "Tap again to confirm — this cannot be undone" : "Reset all progress"}
        </button>
      </div>
    </div>
  );
}
