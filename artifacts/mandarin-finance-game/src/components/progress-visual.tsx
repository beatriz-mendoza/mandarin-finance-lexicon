import { useEffect, useRef, useState } from "react";
import { Flame, X, BookOpen, MessageSquare } from "lucide-react";
import type { DailyActivity } from "@/hooks/use-progress";
import { vocabularyData } from "@/data/vocabulary";
import { phrasesData } from "@/data/phrases";

interface ProgressVisualProps {
  vocabPct: number;
  phrasePct: number;
  knownWords: number;
  totalWords: number;
  knownPhrases: number;
  totalPhrases: number;
  streakDays: number;
  dailyActivity: Record<string, DailyActivity>;
  isDemo?: boolean;
}

// ── Helpers ───────────────────────────────────────────────────
function formatDate(key: string): string {
  const d = new Date(key + "T00:00:00");
  return d.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
}

function cellColor(key: string, activity: Record<string, DailyActivity>): string {
  const a = activity[key];
  if (!a) return "hsl(var(--muted-foreground)/0.18)";
  const total = a.words + a.phrases;
  if (total === 0) return "hsl(var(--muted-foreground)/0.18)";
  if (total <= 2)  return "hsl(var(--primary)/0.25)";
  if (total <= 5)  return "hsl(var(--primary)/0.5)";
  if (total <= 10) return "hsl(var(--primary)/0.75)";
  return "hsl(var(--primary))";
}

// ── Radial arc ────────────────────────────────────────────────
function Arc({ pct, r, strokeWidth, color, delay = 0 }: {
  pct: number; r: number; strokeWidth: number; color: string; delay?: number;
}) {
  const circumference = 2 * Math.PI * r;
  const [offset, setOffset] = useState(circumference);

  useEffect(() => {
    const t = setTimeout(() => setOffset(circumference * (1 - pct / 100)), delay);
    return () => clearTimeout(t);
  }, [pct, circumference, delay]);

  return (
    <circle cx="60" cy="60" r={r} fill="none" stroke={color}
      strokeWidth={strokeWidth} strokeLinecap="round"
      strokeDasharray={circumference} strokeDashoffset={offset}
      style={{ transition: "stroke-dashoffset 1s cubic-bezier(0.4,0,0.2,1)" }}
      transform="rotate(-90 60 60)"
    />
  );
}

// ── Day detail panel ──────────────────────────────────────────
function DayDetail({
  dateKey,
  activity,
  onClose,
}: {
  dateKey: string;
  activity: DailyActivity | undefined;
  onClose: () => void;
}) {
  const total = activity ? activity.words + activity.phrases : 0;
  const words = activity?.wordIds
    ? activity.wordIds.map(id => vocabularyData.find(w => w.id === id)).filter(Boolean)
    : [];
  const phrases = activity?.phraseIds
    ? activity.phraseIds.map(id => phrasesData.find(p => p.id === id)).filter(Boolean)
    : [];

  // Fallback for legacy data (count only, no IDs)
  const hasIdData = (activity?.wordIds ?? []).length > 0 || (activity?.phraseIds ?? []).length > 0;
  const isToday = dateKey === new Date().toISOString().split("T")[0];

  return (
    <div
      className="glass-card rounded-lg overflow-hidden"
      style={{ animation: "slideDown 0.2s ease" }}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-border" style={{ borderColor: "rgba(255,255,255,0.10)" }}>
        <div>
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            {isToday ? "Today" : formatDate(dateKey)}
          </p>
          {total > 0 && (
            <p className="text-sm font-bold text-foreground mt-0.5">
              {total} item{total !== 1 ? "s" : ""} studied
            </p>
          )}
          {total === 0 && (
            <p className="text-sm text-muted-foreground mt-0.5">No study session</p>
          )}
        </div>
        <button
          onClick={onClose}
          className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {total > 0 && (
        <div className="px-4 py-3 space-y-4 max-h-64 overflow-y-auto">
          {/* Vocab words */}
          {activity && activity.words > 0 && (
            <div>
              <div className="flex items-center gap-1.5 mb-2">
                <BookOpen className="w-3.5 h-3.5 text-primary" />
                <span className="text-xs font-semibold text-primary uppercase tracking-wider">
                  {activity.words} vocab term{activity.words !== 1 ? "s" : ""}
                </span>
              </div>
              {hasIdData && words.length > 0 ? (
                <div className="space-y-1.5">
                  {words.map((w) => w && (
                    <div key={w.id} className="flex items-baseline gap-2 group">
                      <span className="text-base font-bold text-foreground leading-none">{w.chinese}</span>
                      <span className="text-xs text-muted-foreground">{w.pinyin}</span>
                      <span className="text-xs text-muted-foreground ml-auto shrink-0">{w.english}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-muted-foreground italic">
                  Studied before per-word tracking was added
                </p>
              )}
            </div>
          )}

          {/* Phrases */}
          {activity && activity.phrases > 0 && (
            <div>
              <div className="flex items-center gap-1.5 mb-2">
                <MessageSquare className="w-3.5 h-3.5 text-secondary" />
                <span className="text-xs font-semibold text-secondary uppercase tracking-wider">
                  {activity.phrases} phrase{activity.phrases !== 1 ? "s" : ""}
                </span>
              </div>
              {hasIdData && phrases.length > 0 ? (
                <div className="space-y-1.5">
                  {phrases.map((p) => p && (
                    <div key={p.id} className="flex items-start gap-2">
                      <span className="text-xs text-foreground leading-relaxed">{p.english}</span>
                      <span className="text-xs text-muted-foreground ml-auto shrink-0 text-right">{p.chinese}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-muted-foreground italic">
                  Studied before per-phrase tracking was added
                </p>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ── Heatmap ───────────────────────────────────────────────────
interface TooltipInfo { key: string; x: number; y: number; row: number }

function HeatmapTooltip({ info, activity }: { info: TooltipInfo; activity: DailyActivity | undefined }) {
  const d = new Date(info.key + "T00:00:00");
  const dateLabel = d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
  const total = activity ? activity.words + activity.phrases : 0;
  const activityLabel = total > 0
    ? `${total} item${total !== 1 ? "s" : ""} studied`
    : "No activity";

  // For the top 3 rows, show tooltip below the cell; otherwise show above
  const showBelow = info.row <= 2;

  return (
    <div
      className="pointer-events-none absolute z-20 -translate-x-1/2"
      style={showBelow
        ? { left: info.x, top: info.y + 18 }
        : { left: info.x, top: info.y - 10, transform: "translateX(-50%) translateY(-100%)" }
      }
    >
      {!showBelow && (
        <div className="w-2 h-2 bg-popover border-r border-b border-border rotate-45 mx-auto mb-[-4px] relative z-[1]" />
      )}
      <div className="bg-popover border border-border rounded-md shadow-lg px-2.5 py-1.5 text-center min-w-[120px]">
        <p className="text-xs font-semibold text-foreground">{dateLabel}</p>
        <p className="text-[10px] text-muted-foreground mt-0.5">{activityLabel}</p>
      </div>
      {showBelow && (
        <div className="w-2 h-2 bg-popover border-l border-t border-border rotate-45 mx-auto -mt-1 relative z-[1]" />
      )}
    </div>
  );
}

function Heatmap({
  dailyActivity,
  selectedKey,
  onCellClick,
}: {
  dailyActivity: Record<string, DailyActivity>;
  selectedKey: string | null;
  onCellClick: (key: string) => void;
}) {
  const [hovered, setHovered] = useState<TooltipInfo | null>(null);
  const outerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const todayKey = today.toISOString().split("T")[0];

  // Full-year 2026 range
  const YEAR = 2026;
  const yearEnd = new Date(YEAR, 11, 31);

  // Start on the Monday on or before Jan 1
  const startDate = new Date(YEAR, 0, 1);
  const startDayOfWeek = (startDate.getDay() + 6) % 7; // 0=Mon … 6=Sun
  startDate.setDate(startDate.getDate() - startDayOfWeek);

  const cells: { date: Date; key: string; col: number; row: number; isFuture: boolean }[] = [];
  const cursor = new Date(startDate);
  let col = 0;
  let todayCol = 0;
  while (cursor <= yearEnd) {
    const dayOfWeek = (cursor.getDay() + 6) % 7;
    const key = cursor.toISOString().split("T")[0];
    const isFuture = cursor > today;
    if (key === todayKey) todayCol = col;
    cells.push({ date: new Date(cursor), key, col, row: dayOfWeek, isFuture });
    cursor.setDate(cursor.getDate() + 1);
    if (dayOfWeek === 6) col++;
  }
  const totalCols = col + 1;

  // Auto-scroll so current week is roughly centred
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const cellSize = 12, gap = 2.5, step = cellSize + gap, leftPad = 14;
    const targetX = leftPad + todayCol * step;
    const half = el.clientWidth / 2;
    el.scrollLeft = Math.max(0, targetX - half);
  }, [todayCol]);

  // Month labels
  const monthLabels: { label: string; col: number }[] = [];
  cells.forEach((c) => {
    if (c.row === 0 && c.date.getDate() <= 7) {
      const label = c.date.toLocaleString("default", { month: "short" });
      if (!monthLabels.length || monthLabels[monthLabels.length - 1].label !== label) {
        monthLabels.push({ label, col: c.col });
      }
    }
  });

  const cellSize = 12;
  const gap = 2.5;
  const step = cellSize + gap;
  const leftPad = 14;
  const topPad = 16;
  const svgW = leftPad + totalCols * step;
  const svgH = topPad + 7 * step;

  function handleMouseEnter(e: React.MouseEvent, key: string, row: number) {
    if (!outerRef.current) return;
    const rect = outerRef.current.getBoundingClientRect();
    setHovered({ key, x: e.clientX - rect.left, y: e.clientY - rect.top, row });
  }

  return (
    <div ref={outerRef} className="relative cursor-default select-none" onMouseLeave={() => setHovered(null)}>
      {hovered && (
        <HeatmapTooltip info={hovered} activity={dailyActivity[hovered.key]} />
      )}
      <div ref={scrollRef} className="overflow-x-auto">
      <svg width={svgW} height={svgH} style={{ display: "block" }}>
        {/* Month labels */}
        {monthLabels.map((m) => (
          <text key={`month-${m.col}`} x={leftPad + m.col * step} y={10}
            fontSize={9} fill="hsl(var(--muted-foreground))" fontFamily="inherit">
            {m.label}
          </text>
        ))}
        {/* Day labels */}
        {([0, 2, 4] as const).map((row, i) => (
          <text key={`day-${row}`} x={0} y={topPad + row * step + cellSize - 2}
            fontSize={8} fill="hsl(var(--muted-foreground))" fontFamily="inherit">
            {["M", "W", "F"][i]}
          </text>
        ))}
        {/* Cells */}
        {cells.map((c) => {
          const x = leftPad + c.col * step;
          const y = topPad + c.row * step;
          const isToday = c.key === todayKey;
          const isSelected = c.key === selectedKey;

          if (c.isFuture) {
            return (
              <rect
                key={c.key}
                x={x} y={y}
                width={cellSize} height={cellSize}
                rx={2.5}
                fill="hsl(var(--muted-foreground)/0.08)"
              />
            );
          }

          return (
            <g
              key={c.key}
              onClick={() => onCellClick(c.key)}
              onMouseEnter={(e) => handleMouseEnter(e, c.key, c.row)}
              onMouseLeave={() => setHovered(null)}
              style={{ cursor: "pointer" }}
            >
              {/* Hit-target (slightly larger invisible rect) */}
              <rect x={x - 2} y={y - 2} width={cellSize + 4} height={cellSize + 4} fill="transparent" />
              {/* Cell */}
              <rect
                x={x} y={y}
                width={cellSize} height={cellSize}
                rx={2.5}
                fill={cellColor(c.key, dailyActivity)}
                style={{ transition: "fill 0.25s ease, opacity 0.25s ease" }}
                opacity={isSelected ? 1 : (selectedKey ? 0.6 : 1)}
              />
              {/* Selected ring */}
              {isSelected && (
                <rect x={x - 2} y={y - 2} width={cellSize + 4} height={cellSize + 4}
                  rx={4} fill="none" stroke="hsl(var(--card-foreground))" strokeWidth={1.5} />
              )}
              {/* Today ring (when not selected) */}
              {isToday && !isSelected && (
                <rect x={x - 1} y={y - 1} width={cellSize + 2} height={cellSize + 2}
                  rx={3.5} fill="none" stroke="hsl(var(--primary))" strokeWidth={1.5} />
              )}
            </g>
          );
        })}
      </svg>
      </div>
    </div>
  );
}

// ── Main component ────────────────────────────────────────────
export function ProgressVisual({
  vocabPct, phrasePct,
  knownWords, totalWords,
  knownPhrases, totalPhrases,
  streakDays, dailyActivity,
  isDemo = false,
}: ProgressVisualProps) {
  const [mounted, setMounted] = useState(false);
  const [selectedKey, setSelectedKey] = useState<string | null>(null);

  useEffect(() => { setMounted(true); }, []);

  function handleCellClick(key: string) {
    setSelectedKey(prev => prev === key ? null : key);
  }

  return (
    <div
      className="glass-card rounded-xl p-5 space-y-5"
      style={{
        boxShadow: "inset 0 1px 0 rgba(255,255,255,0.14), 0 2px 4px rgba(0,0,0,0.18), 0 12px 28px rgba(0,0,0,0.32), 0 32px 64px rgba(0,0,0,0.22)",
      }}
    >

      {isDemo && (
        <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground/50 text-right">
          Preview — your data appears here as you study
        </p>
      )}

      {/* ── Rings + stats ────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
        <div className="relative shrink-0">
          <svg width="120" height="120" viewBox="0 0 120 120">
            <circle cx="60" cy="60" r="48" fill="none" stroke="hsl(var(--muted)/0.4)" strokeWidth="7" />
            <circle cx="60" cy="60" r="36" fill="none" stroke="hsl(var(--muted)/0.4)" strokeWidth="5" />
            {mounted && (
              <>
                <Arc pct={vocabPct} r={48} strokeWidth={7} color="hsl(var(--primary))" delay={80} />
                <Arc pct={phrasePct} r={36} strokeWidth={5} color="hsl(var(--secondary))" delay={300} />
              </>
            )}
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="text-xl font-serif font-bold text-primary leading-none">{vocabPct}%</span>
            <span className="text-[10px] text-muted-foreground mt-0.5">vocab</span>
          </div>
        </div>

        <div className="flex sm:flex-col items-center sm:items-start justify-around sm:justify-start w-full sm:w-auto sm:flex-1 gap-4 sm:gap-3">
          <div className="text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-1.5 mb-0.5">
              <span className="w-2.5 h-2.5 rounded-full bg-primary inline-block" />
              <span className="text-xs text-muted-foreground">Vocabulary</span>
            </div>
            <p className="text-lg font-serif font-bold text-foreground leading-none">
              {knownWords}<span className="text-sm font-sans font-normal text-muted-foreground"> / {totalWords}</span>
            </p>
          </div>
          <div className="text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-1.5 mb-0.5">
              <span className="w-2.5 h-2.5 rounded-full bg-secondary inline-block" />
              <span className="text-xs text-muted-foreground">Phrases</span>
            </div>
            <p className="text-lg font-serif font-bold text-foreground leading-none">
              {knownPhrases}<span className="text-sm font-sans font-normal text-muted-foreground"> / {totalPhrases}</span>
            </p>
          </div>
          <div className="flex items-center gap-1.5 sm:pt-1 sm:border-t sm:border-border sm:w-full">
            <Flame className="w-4 h-4 text-orange-400 shrink-0" />
            <span className="text-sm font-semibold text-foreground">{streakDays}</span>
            <span className="text-xs text-muted-foreground">day streak</span>
          </div>
        </div>
      </div>

      {/* ── Heatmap ─────────────────────────────────────── */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
            Activity — 2026
          </p>
          {selectedKey && (
            <button
              onClick={() => setSelectedKey(null)}
              className="text-[10px] text-muted-foreground hover:text-foreground transition-colors"
            >
              Clear selection
            </button>
          )}
        </div>

        <Heatmap
          dailyActivity={dailyActivity}
          selectedKey={selectedKey}
          onCellClick={handleCellClick}
        />

        {/* Legend */}
        <div className="flex items-center gap-1.5 justify-end">
          <span className="text-[9px] text-muted-foreground">Less</span>
          {["hsl(var(--muted)/0.3)", "hsl(var(--primary)/0.25)", "hsl(var(--primary)/0.5)", "hsl(var(--primary)/0.75)", "hsl(var(--primary))"].map((c, i) => (
            <span key={i} className="w-2.5 h-2.5 rounded-sm inline-block" style={{ background: c }} />
          ))}
          <span className="text-[9px] text-muted-foreground">More</span>
        </div>

        {/* Detail panel */}
        {selectedKey && (
          <DayDetail
            dateKey={selectedKey}
            activity={dailyActivity[selectedKey]}
            onClose={() => setSelectedKey(null)}
          />
        )}
      </div>
    </div>
  );
}
