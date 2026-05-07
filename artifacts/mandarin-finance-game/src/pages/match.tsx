import { useState, useEffect } from "react";
import { vocabularyData } from "@/data/vocabulary";
import { useDifficulty } from "@/hooks/use-difficulty";
import { RefreshCcw, Timer, Zap } from "lucide-react";
import { cn, chineseTileFontSize } from "@/lib/utils";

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

interface Tile {
  id: string;
  wordId: number;
  content: string;
  type: 'chinese' | 'english';
  isMatched: boolean;
}

export default function Match() {
  const { difficulty } = useDifficulty();
  const [gameState, setGameState] = useState<'start' | 'playing' | 'won'>('start');
  const [tiles, setTiles] = useState<Tile[]>([]);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [time, setTime] = useState(0);
  const [celebrateIds, setCelebrateIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (gameState === 'playing') interval = setInterval(() => setTime(t => t + 1), 1000);
    return () => clearInterval(interval);
  }, [gameState]);

  const startGame = () => {
    const shuffled = [...vocabularyData].sort(() => Math.random() - 0.5);
    const selected = shuffled.slice(0, difficulty.matchPairs);
    const newTiles: Tile[] = [];
    selected.forEach(word => {
      newTiles.push({ id: `c-${word.id}`, wordId: word.id, content: word.chinese, type: 'chinese', isMatched: false });
      newTiles.push({ id: `e-${word.id}`, wordId: word.id, content: word.english, type: 'english', isMatched: false });
    });
    setTiles(newTiles.sort(() => Math.random() - 0.5));
    setGameState('playing');
    setSelectedIds([]);
    setMoves(0);
    setTime(0);
  };

  const handleTileClick = (id: string) => {
    if (selectedIds.length === 2) return;
    if (selectedIds.includes(id)) return;
    const newSelected = [...selectedIds, id];
    setSelectedIds(newSelected);
    if (newSelected.length === 2) {
      setMoves(m => m + 1);
      const t1 = tiles.find(t => t.id === newSelected[0]);
      const t2 = tiles.find(t => t.id === newSelected[1]);
      if (t1 && t2 && t1.wordId === t2.wordId && t1.type !== t2.type) {
        navigator.vibrate?.(40);
        setCelebrateIds(prev => new Set([...prev, t1.id, t2.id]));
        setTimeout(() => setCelebrateIds(prev => { const s = new Set(prev); s.delete(t1.id); s.delete(t2.id); return s; }), 550);
        setTimeout(() => {
          setTiles(prev => prev.map(t => t.id === t1.id || t.id === t2.id ? { ...t, isMatched: true } : t));
          setSelectedIds([]);
        }, 300);
      } else {
        setTimeout(() => setSelectedIds([]), 800);
      }
    }
  };

  useEffect(() => {
    if (gameState === 'playing' && tiles.length > 0 && tiles.every(t => t.isMatched)) {
      setTimeout(() => {
        setGameState('won');
      }, 500);
    }
  }, [tiles, gameState]);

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
            配
          </div>

          <div className="relative px-8 pt-9 pb-8 flex flex-col items-center gap-7">

            {/* Icon — lime-tinted glass circle */}
            <div
              className="w-14 h-14 flex items-center justify-center shrink-0"
              style={{ background: "rgba(200,241,53,0.12)", border: "1px solid rgba(200,241,53,0.30)", borderRadius: "16px" }}
            >
              <Zap className="w-7 h-7" style={{ color: "#CEFF00" }} />
            </div>

            {/* Title + hero pair count */}
            <div className="text-center space-y-1.5">
              <h1
                className="text-xl font-bold"
                style={{ color: "rgba(255,255,255,0.90)" }}
              >
                Floor Trade
              </h1>
              <p
                className="text-sm"
                style={{ color: "rgba(255,255,255,0.40)" }}
              >
                Match every Chinese term to its English meaning.
              </p>

              {/* 48px hero count */}
              <div className="flex items-baseline justify-center gap-2 mt-3">
                <span
                  className="font-extrabold tabular-nums leading-none"
                  style={{ fontSize: "3rem", color: "rgba(255,255,255,0.90)" }}
                >
                  {difficulty.matchPairs}
                </span>
                <span
                  className="text-sm font-medium"
                  style={{ color: "rgba(255,255,255,0.35)" }}
                >
                  pairs to match
                </span>
              </div>
            </div>

            {/* CTA — lime fill, dark navy text, 50px pill */}
            <button
              onClick={startGame}
              className="w-full font-bold py-4 text-sm tracking-wide transition-opacity hover:opacity-90 active:opacity-80"
              style={{
                background: "#CEFF00",
                color: "#111820",
                borderRadius: "50px",
              }}
            >
              Open the Floor
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-4 relative">
      <div
        className="flex items-center justify-between rounded-2xl px-4 py-2.5"
        style={{
          background: "rgba(255,255,255,0.07)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          border: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <div className="flex items-center gap-6 text-sm" style={{ color: "rgba(255,255,255,0.55)" }}>
          <span className="flex items-center gap-1.5"><Timer className="w-4 h-4" />{Math.floor(time / 60)}:{(time % 60).toString().padStart(2, '0')}</span>
          <span className="flex items-center gap-1.5"><Zap className="w-4 h-4" />{moves} moves</span>
        </div>
        <button
          onClick={startGame}
          className="text-xs flex items-center gap-1.5 transition-opacity hover:opacity-80"
          style={{ color: "rgba(255,255,255,0.42)" }}
        >
          <RefreshCcw className="w-3.5 h-3.5" /> Reset
        </button>
      </div>

      {gameState === 'won' && (
        <div
          className="absolute inset-0 z-50 flex items-center justify-center rounded-2xl"
          style={{ background: "rgba(16,24,36,0.88)", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)" }}
        >
          <div
            className="p-10 text-center max-w-sm w-full mx-4 space-y-4 rounded-3xl overflow-hidden"
            style={{
              background: "rgba(255,255,255,0.09)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
              border: "1px solid rgba(206,255,0,0.28)",
              boxShadow: "0 1px 0 0 rgba(255,255,255,0.08) inset, 0 16px 48px rgba(0,0,0,0.40)",
            }}
          >
            <h2 className="text-3xl font-serif font-bold" style={{ color: "#CEFF00" }}>Deal Done!</h2>
            <div className="text-sm space-y-1" style={{ color: "rgba(255,255,255,0.45)" }}>
              <p>{moves} moves · {time}s</p>
            </div>
            <button
              onClick={startGame}
              className="w-full flex items-center justify-center gap-2 font-bold py-3 rounded-xl transition-opacity hover:opacity-90"
              style={{ background: "#CEFF00", color: "#111820" }}
            >
              <RefreshCcw className="w-4 h-4" /> Play Again
            </button>
          </div>
        </div>
      )}

      <div className={cn(
        "grid gap-3",
        difficulty.matchPairs <= 4 ? "grid-cols-2 md:grid-cols-4" :
        difficulty.matchPairs <= 6 ? "grid-cols-2 md:grid-cols-3 lg:grid-cols-4" :
        "grid-cols-2 md:grid-cols-4"
      )}>
        {tiles.map((tile) => {
          const isSelected = selectedIds.includes(tile.id);
          const isMatched = tile.isMatched;
          return (
            <button
              key={tile.id}
              disabled={isMatched || (selectedIds.length === 2 && !isSelected)}
              onClick={() => handleTileClick(tile.id)}
              className={cn(
                "h-28 flex items-center justify-center p-3 text-center rounded-lg border-2 font-bold transition-all duration-200",
                tile.type === 'chinese' ? "font-serif" : "text-sm font-sans leading-tight",
                isMatched
                  ? "bg-green-500/5 border-green-500/20 text-green-600/30 scale-95"
                  : isSelected
                  ? "border-primary scale-105"
                  : "hover:border-primary/40",
                celebrateIds.has(tile.id) ? "animate-lime-pulse" : ""
              )}
              style={{
                ...(tile.type === 'chinese' ? { fontSize: chineseTileFontSize(tile.content) } : {}),
                ...(!isMatched && !isSelected ? {
                  background: "rgba(86, 122, 158, 0.20)",
                  backdropFilter: "blur(16px)",
                  WebkitBackdropFilter: "blur(16px)",
                  borderColor: "rgba(255,255,255,0.12)",
                  color: "rgba(255,255,255,0.88)"
                } : isSelected ? {
                  background: "hsl(var(--primary) / 0.16)",
                  borderColor: "hsl(var(--primary))",
                  color: "rgba(255,255,255,0.95)"
                } : {})
              }}
            >
              {tile.content}
            </button>
          );
        })}
      </div>
    </div>
  );
}
