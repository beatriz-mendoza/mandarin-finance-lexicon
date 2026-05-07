import { useState, useMemo, useEffect, useRef, useCallback } from "react";
import { vocabularyData } from "@/data/vocabulary";
import { useProgress } from "@/hooks/use-progress";
import { useDifficulty } from "@/hooks/use-difficulty";
import { useSpeech } from "@/hooks/use-speech";
import { useSRS, MASTERY_CONFIG } from "@/hooks/use-srs";
import { ChevronLeft, ChevronRight, ChevronDown, ChevronUp, CheckCircle2, RotateCcw, Volume2, Eye, EyeOff, Pencil, Eraser } from "lucide-react";
import { SpeakButton } from "@/components/speak-button";
import { ScrollableChips } from "@/components/scrollable-chips";
import { cn, chineseCharFontSize } from "@/lib/utils";

type FlashcardMode = "standard" | "listen" | "write";

const CANVAS_SIZE = 280;

function drawGrid(ctx: CanvasRenderingContext2D, size: number) {
  ctx.clearRect(0, 0, size, size);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, size, size);

  ctx.strokeStyle = "#cbd5e1";
  ctx.lineWidth = 1;
  ctx.setLineDash([5, 5]);

  ctx.beginPath();
  ctx.moveTo(size / 2, 0); ctx.lineTo(size / 2, size);
  ctx.moveTo(0, size / 2); ctx.lineTo(size, size / 2);
  ctx.stroke();

  ctx.strokeStyle = "#e2e8f0";
  ctx.beginPath();
  ctx.moveTo(0, 0); ctx.lineTo(size, size);
  ctx.moveTo(size, 0); ctx.lineTo(0, size);
  ctx.stroke();

  ctx.setLineDash([]);
  ctx.strokeStyle = "#94a3b8";
  ctx.lineWidth = 2;
  ctx.strokeRect(1, 1, size - 2, size - 2);
}

export default function Flashcards() {
  const { progress, markKnown, markStillLearning } = useProgress();
  const { difficulty } = useDifficulty();
  const { speak } = useSpeech();
  const { getMastery } = useSRS();
  const [glowKnown, setGlowKnown] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [categoryFilters, setCategoryFilters] = useState<Set<string>>(new Set());
  const [statusFilter, setStatusFilter] = useState<"all" | "new" | "learning" | "known">("all");
  const [mode, setMode] = useState<FlashcardMode>("standard");
  const [listenRevealed, setListenRevealed] = useState(false);
  const [writeRevealed, setWriteRevealed] = useState(false);
  const [hidePinyin, setHidePinyin] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [deepLinkWordId, setDeepLinkWordId] = useState<number | null>(null);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isDrawing = useRef(false);
  const lastPos = useRef<{ x: number; y: number } | null>(null);

  const toggleCategory = useCallback((cat: string) => {
    setCategoryFilters(prev => {
      const next = new Set(prev);
      next.has(cat) ? next.delete(cat) : next.add(cat);
      return next;
    });
    setCurrentIndex(0);
    setIsFlipped(false);
    setListenRevealed(false);
    setWriteRevealed(false);
  }, []);

  const changeStatus = (s: "all" | "new" | "learning" | "known") => {
    setStatusFilter(s);
    setCurrentIndex(0);
    setIsFlipped(false);
    setListenRevealed(false);
    setWriteRevealed(false);
  };

  const categories = useMemo(() => Array.from(new Set(vocabularyData.map(w => w.category))), []);

  // Stable shuffle order — only re-rolls when the explicit filter selectors change,
  // not on every individual card mark. This keeps the card sequence stable while
  // still reacting to mastery/known changes (e.g. after a Review session).
  const filterKey = Array.from(categoryFilters).sort().join(",") + "|" + statusFilter;
  const shuffleOrderRef = useRef<number[]>([]);
  const prevFilterKeyRef = useRef<string>("");

  const filteredWords = useMemo(() => {
    const base = vocabularyData.filter(w => {
      const matchesCat = categoryFilters.size === 0 || categoryFilters.has(w.category);
      const mastery = getMastery(w.id);
      const isKnown = progress.knownWords.includes(w.id);
      let matchesStatus = true;
      if (statusFilter === "new") matchesStatus = mastery === "new";
      else if (statusFilter === "learning") matchesStatus = mastery === "learning" || mastery === "familiar";
      else if (statusFilter === "known") matchesStatus = isKnown;
      return matchesCat && matchesStatus;
    });

    // Reshuffle only when the user explicitly changes category or status filter.
    if (prevFilterKeyRef.current !== filterKey) {
      prevFilterKeyRef.current = filterKey;
      shuffleOrderRef.current = base.map((_, i) => i).sort(() => Math.random() - 0.5);
    } else {
      // Filters unchanged — trim or extend the stable order to match new base length.
      const existing = shuffleOrderRef.current.filter(i => i < base.length);
      shuffleOrderRef.current = existing;
    }

    return shuffleOrderRef.current.map(i => base[i]).filter(Boolean) as typeof base;
  }, [filterKey, getMastery, progress.knownWords, statusFilter, categoryFilters]);

  const currentWord = filteredWords[currentIndex];
  const isKnown = currentWord ? progress.knownWords.includes(currentWord.id) : false;
  const mastery = currentWord ? getMastery(currentWord.id) : 'new';
  const masteryCfg = MASTERY_CONFIG[mastery];

  // ── Canvas helpers ────────────────────────────────────────────────────────
  const initCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.width = CANVAS_SIZE;
    canvas.height = CANVAS_SIZE;
    const ctx = canvas.getContext("2d");
    if (ctx) drawGrid(ctx, CANVAS_SIZE);
  }, []);

  const clearCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (ctx) drawGrid(ctx, CANVAS_SIZE);
    setWriteRevealed(false);
  }, []);

  const getPos = (e: React.MouseEvent | React.TouchEvent) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    const sx = CANVAS_SIZE / rect.width;
    const sy = CANVAS_SIZE / rect.height;
    if ("touches" in e) {
      return { x: (e.touches[0].clientX - rect.left) * sx, y: (e.touches[0].clientY - rect.top) * sy };
    }
    return { x: (e.clientX - rect.left) * sx, y: (e.clientY - rect.top) * sy };
  };

  const startDraw = (e: React.MouseEvent | React.TouchEvent) => {
    isDrawing.current = true;
    lastPos.current = getPos(e);
  };

  const onDraw = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const pos = getPos(e);
    const last = lastPos.current;
    if (last) {
      ctx.beginPath();
      ctx.moveTo(last.x, last.y);
      ctx.lineTo(pos.x, pos.y);
      ctx.strokeStyle = "#1e293b";
      ctx.lineWidth = 4;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.stroke();
    }
    lastPos.current = pos;
  };

  const endDraw = () => {
    isDrawing.current = false;
    lastPos.current = null;
  };

  // Init canvas when mode = write or word changes; collapse details on every card change
  useEffect(() => {
    setShowDetails(false);
    if (mode === "write") {
      setTimeout(initCanvas, 30);
      setWriteRevealed(false);
    }
  }, [mode, currentIndex, initCanvas]);

  // Auto-play in listen mode
  useEffect(() => {
    if (mode === "listen" && currentWord && !isFlipped) {
      const timer = setTimeout(() => speak(currentWord.chinese), 400);
      return () => clearTimeout(timer);
    }
  }, [currentIndex, mode, currentWord]);

  // Deep-link: ?word=<id> — step 1: parse URL param and reset filters
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const wordParam = params.get("word");
    if (!wordParam) return;
    const wordId = parseInt(wordParam, 10);
    if (isNaN(wordId)) return;
    setCategoryFilters(new Set());
    setStatusFilter("all");
    setDeepLinkWordId(wordId);
  }, []);

  // Deep-link: ?word=<id> — step 2: once filteredWords has updated, find the card
  useEffect(() => {
    if (deepLinkWordId === null) return;
    const idx = filteredWords.findIndex(w => w.id === deepLinkWordId);
    if (idx >= 0) {
      setCurrentIndex(idx);
      setDeepLinkWordId(null);
    }
  }, [deepLinkWordId, filteredWords]);

  const handleNext = () => {
    setIsFlipped(false);
    setListenRevealed(false);
    setWriteRevealed(false);
    setTimeout(() => setCurrentIndex(prev => (prev + 1) % filteredWords.length), 150);
  };
  const handlePrev = () => {
    setIsFlipped(false);
    setListenRevealed(false);
    setWriteRevealed(false);
    setTimeout(() => setCurrentIndex(prev => (prev - 1 + filteredWords.length) % filteredWords.length), 150);
  };
  const handleKnown = () => {
    if (currentWord) { markKnown(currentWord.id); }
    if (navigator.vibrate) navigator.vibrate(40);
    setGlowKnown(true);
    setTimeout(() => { setGlowKnown(false); handleNext(); }, 600);
  };
  const handleLearning = () => {
    if (currentWord) markStillLearning(currentWord.id);
    handleNext();
  };

  const switchMode = (m: FlashcardMode) => {
    setMode(m);
    setIsFlipped(false);
    setListenRevealed(false);
    setWriteRevealed(false);
  };

  if (filteredWords.length === 0) return (
    <div className="max-w-2xl mx-auto flex flex-col gap-6">
      <div className="flex items-center gap-2">
        <h1 className="text-xl font-serif font-bold text-primary">Flashcards</h1>
      </div>
      <div className="text-center py-16 bg-card border border-dashed border-border rounded-xl">
        <p className="text-muted-foreground text-sm">No cards match the current filters.</p>
        <button
          onClick={() => { setCategoryFilters(new Set()); setStatusFilter("all"); setCurrentIndex(0); }}
          className="mt-3 text-xs text-primary hover:underline"
        >
          Clear filters
        </button>
      </div>
    </div>
  );

  const MasteryBadge = () => (
    <span className={cn("flex items-center gap-1 text-[10px] font-medium", masteryCfg.color)}>
      <span className={cn("w-1.5 h-1.5 rounded-full", masteryCfg.dot)} />
      {masteryCfg.label}
    </span>
  );

  return (
    <div className="max-w-2xl mx-auto flex flex-col gap-3 md:gap-6">
      {/* Header row */}
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2">
          <h1 className="text-xl font-serif font-bold text-primary">Flashcards</h1>
          <div
            className="flex items-center gap-0.5 p-0.5 rounded-xl"
            style={{
              background: "rgba(255,255,255,0.07)",
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
              border: "1px solid rgba(255,255,255,0.09)",
            }}
          >
            <button
              onClick={() => switchMode("standard")}
              className="px-2.5 py-1 text-xs font-medium rounded-lg transition-all"
              style={mode === "standard"
                ? { background: "rgba(255,255,255,0.14)", color: "rgba(255,255,255,0.95)", boxShadow: "0 1px 0 rgba(255,255,255,0.08) inset", border: "1px solid rgba(200,241,53,0.55)" }
                : { color: "rgba(255,255,255,0.42)" }}
            >
              Standard
            </button>
            <button
              onClick={() => switchMode("listen")}
              className="flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-lg transition-all"
              style={mode === "listen"
                ? { background: "rgba(255,255,255,0.14)", color: "rgba(255,255,255,0.95)", boxShadow: "0 1px 0 rgba(255,255,255,0.08) inset", border: "1px solid rgba(200,241,53,0.55)" }
                : { color: "rgba(255,255,255,0.42)", background: "rgba(255,255,255,0.08)" }}
            >
              <Volume2 className="w-3 h-3" /> Listen
            </button>
            <button
              onClick={() => switchMode("write")}
              className="flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-lg transition-all"
              style={mode === "write"
                ? { background: "rgba(255,255,255,0.14)", color: "rgba(255,255,255,0.95)", boxShadow: "0 1px 0 rgba(255,255,255,0.08) inset", border: "1px solid rgba(200,241,53,0.55)" }
                : { color: "rgba(255,255,255,0.42)", background: "rgba(255,255,255,0.08)" }}
            >
              <Pencil className="w-3 h-3" /> Write
            </button>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setHidePinyin(h => !h)}
            title={hidePinyin ? "Show pinyin" : "Hide pinyin"}
            className={cn("flex items-center gap-1 px-2 py-1 rounded border text-xs font-medium transition-colors", hidePinyin ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:border-primary/40")}
          >
            {hidePinyin ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            PY
          </button>
          <span className="text-xs text-muted-foreground">{filteredWords.length} cards</span>
        </div>
      </div>

      {/* Status filter */}
      <div className="flex gap-1.5">
        {(["all", "new", "learning", "known"] as const).map(s => (
          <button
            key={s}
            onClick={() => changeStatus(s)}
            className={cn(
              "px-3 py-1 rounded-full text-xs font-medium transition-colors capitalize",
              statusFilter === s
                ? "bg-primary text-primary-foreground"
                : "glass-pill"
            )}
            style={statusFilter !== s && s !== "all" ? { background: "rgba(200,241,53,0.05)" } : undefined}
          >
            {s}
          </button>
        ))}
      </div>

      {/* Progress bar */}
      <div className="w-full overflow-hidden" style={{ height: "4px", borderRadius: "4px", background: "rgba(255,255,255,0.08)" }}>
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${filteredWords.length > 0 ? ((currentIndex + 1) / filteredWords.length) * 100 : 0}%`, background: "#CEFF00" }}
        />
      </div>

      {/* Category chips */}
      <ScrollableChips>
        <button
          onClick={() => { setCategoryFilters(new Set()); setCurrentIndex(0); setIsFlipped(false); setListenRevealed(false); setWriteRevealed(false); }}
          className={cn(
            "shrink-0 px-3 py-1 rounded-full text-xs font-medium transition-colors",
            categoryFilters.size === 0 ? "bg-primary text-primary-foreground" : "glass-pill"
          )}
        >
          All categories
        </button>
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => toggleCategory(cat)}
            className={cn(
              "shrink-0 px-3 py-1 rounded-full text-xs font-medium transition-colors whitespace-nowrap",
              categoryFilters.has(cat)
                ? "bg-primary text-primary-foreground"
                : "glass-pill"
            )}
          >
            {cat}
          </button>
        ))}
      </ScrollableChips>

      {/* ── Card area ─────────────────────────────────────────────────────── */}
      <div className="flex flex-col items-center w-full">

        {/* ── Write mode ───────────────────────────────────────────────────── */}
        {mode === "write" && (
          <div className="w-full max-w-md space-y-4">
            {/* Prompt */}
            <div className="rounded-xl px-6 py-5 text-center glass-card">
              <div className="flex items-center justify-end mb-3">
                <MasteryBadge />
              </div>
              <div className="text-3xl font-bold text-foreground mb-1">{currentWord.english}</div>
              <div className="text-base" style={{ color: "rgba(206,255,0,0.75)" }}>{currentWord.pinyin}</div>
              <p className="text-xs text-muted-foreground/60 mt-2">Write the character(s) in the box below</p>
            </div>

            {/* Canvas */}
            <div className="flex flex-col items-center gap-3">
              <canvas
                ref={canvasRef}
                className="rounded-xl border-2 border-border shadow-sm touch-none bg-white cursor-crosshair"
                style={{ width: "100%", maxWidth: CANVAS_SIZE, height: "auto", aspectRatio: "1" }}
                onMouseDown={startDraw}
                onMouseMove={onDraw}
                onMouseUp={endDraw}
                onMouseLeave={endDraw}
                onTouchStart={e => { e.preventDefault(); startDraw(e); }}
                onTouchMove={e => { e.preventDefault(); onDraw(e); }}
                onTouchEnd={endDraw}
              />
              <div className="flex items-center gap-2">
                <button
                  onClick={clearCanvas}
                  className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground border border-border bg-card rounded-lg px-3 py-1.5 transition-colors"
                >
                  <Eraser className="w-3.5 h-3.5" /> Clear
                </button>
                {!writeRevealed && (
                  <button
                    onClick={() => setWriteRevealed(true)}
                    className="flex items-center gap-1.5 text-xs font-medium text-primary bg-primary/10 border border-primary/20 rounded-lg px-3 py-1.5 hover:bg-primary/20 transition-colors"
                  >
                    <Eye className="w-3.5 h-3.5" /> Reveal answer
                  </button>
                )}
              </div>
            </div>

            {/* Revealed character */}
            {writeRevealed && (
              <div className="rounded-xl p-6 text-center space-y-2 glass-card" style={{ borderColor: "hsl(var(--primary) / 0.30)" }}>
                <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-medium">Correct answer</p>
                <div className="flex items-center justify-center gap-3">
                  <div
                    className="font-serif font-bold text-primary cursor-pointer hover:opacity-75 transition-opacity select-none leading-none"
                    style={{ fontSize: chineseCharFontSize(currentWord.chinese) }}
                    onClick={() => speak(currentWord.chinese)}
                    title="Click to hear pronunciation"
                  >{currentWord.chinese}</div>
                  <SpeakButton text={currentWord.chinese} size="md" />
                </div>
                <p className="text-sm" style={{ color: "rgba(206,255,0,0.75)" }}>{currentWord.pinyin}</p>
                <button
                  className="flex items-center gap-1.5 text-xs text-muted-foreground/60 hover:text-muted-foreground transition-colors mx-auto mt-1"
                  onClick={() => setShowDetails(s => !s)}
                >
                  {showDetails ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                  {showDetails ? "Hide details" : "Example & notes"}
                </button>
                {showDetails && (
                  <div className="bg-muted/50 border border-border rounded-lg p-3 text-left space-y-1.5 mt-1">
                    <p className="text-sm text-foreground/80">{currentWord.example}</p>
                    <p className="text-xs text-muted-foreground">{currentWord.examplePinyin}</p>
                    <p className="text-xs text-foreground/60">{currentWord.exampleEnglish}</p>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* ── Listen First mode ─────────────────────────────────────────────── */}
        {mode === "listen" && (
          <div className="w-full max-w-md aspect-[3/4] relative">
            {!listenRevealed ? (
              <div className="absolute inset-0 rounded-xl p-8 flex flex-col items-center justify-center text-center gap-6 glass-card">
                <div className="flex items-center justify-end w-full absolute top-5 px-5">
                  <MasteryBadge />
                </div>
                <button
                  onClick={() => speak(currentWord.chinese)}
                  className="w-20 h-20 rounded-full flex items-center justify-center hover:opacity-80 transition-opacity"
                  style={{ background: "hsl(var(--primary) / 0.1)", border: "2px solid hsl(var(--primary) / 0.3)" }}
                  title="Play audio"
                >
                  <Volume2 className="w-9 h-9" style={{ color: "hsl(var(--card-foreground))" }} />
                </button>
                <div className="space-y-1">
                  <p className="text-sm font-medium text-white">Listen and identify</p>
                  <p className="text-xs text-muted-foreground/70">What finance term is this?</p>
                </div>
                <button
                  onClick={() => setListenRevealed(true)}
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-white transition-colors"
                >
                  <Eye className="w-4 h-4" /> Reveal answer
                </button>
              </div>
            ) : (
              <div
                className="absolute inset-0 rounded-xl p-8 flex flex-col items-center justify-center text-center cursor-pointer transition-all glass-card"
                onClick={() => setIsFlipped(!isFlipped)}
              >
                {!isFlipped ? (
                  <>
                    <div className="flex items-center justify-end w-full absolute top-5 px-5">
                      <MasteryBadge />
                    </div>
                    {isKnown && <CheckCircle2 className="w-4 h-4 text-green-400 absolute top-5 right-5" />}
                    <div
                      className="font-serif font-bold mb-4 cursor-pointer hover:opacity-80 transition-opacity select-none leading-none"
                      style={{ color: "hsl(var(--card-foreground))", fontSize: chineseCharFontSize(currentWord.chinese) }}
                      onClick={e => { e.stopPropagation(); speak(currentWord.chinese); }}
                      title="Click to hear pronunciation"
                    >{currentWord.chinese}</div>
                    {!hidePinyin && <p className="text-base" style={{ color: "rgba(206,255,0,0.75)" }}>{currentWord.pinyin}</p>}
                    <p className="text-xs text-muted-foreground/70 mt-10">Tap to see full definition</p>
                  </>
                ) : (
                  <div className="space-y-3 w-full">
                    <div className="flex items-center gap-2 justify-center">
                      <div
                        className="text-4xl font-serif font-bold cursor-pointer hover:opacity-80 transition-opacity select-none"
                        style={{ color: "hsl(var(--card-foreground))" }}
                        onClick={e => { e.stopPropagation(); speak(currentWord.chinese); }}
                        title="Click to hear pronunciation"
                      >{currentWord.chinese}</div>
                      <SpeakButton text={currentWord.chinese} size="sm" />
                    </div>
                    {!hidePinyin && <p style={{ color: "rgba(206,255,0,0.75)" }}>{currentWord.pinyin}</p>}
                    <div className="w-10 h-px bg-border mx-auto" />
                    <div className="text-2xl font-bold text-white">{currentWord.english}</div>
                    <button
                      className="flex items-center gap-1.5 text-xs text-muted-foreground/70 hover:text-foreground/70 transition-colors mx-auto"
                      onClick={e => { e.stopPropagation(); setShowDetails(s => !s); }}
                    >
                      {showDetails ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                      {showDetails ? "Hide details" : "Example & notes"}
                    </button>
                    {showDetails && (
                      <div className="rounded-lg p-4 text-left space-y-2" style={{ background: "hsl(var(--muted))", border: "1px solid hsl(var(--border))" }}>
                        <div className="flex items-start justify-between gap-2" onClick={e => e.stopPropagation()}>
                          <p className="text-sm text-foreground/80">{currentWord.example}</p>
                          <SpeakButton text={currentWord.example} size="sm" className="shrink-0 mt-0.5" />
                        </div>
                        <p className="text-xs text-muted-foreground">{currentWord.examplePinyin}</p>
                        <p className="text-xs text-muted-foreground/70">{currentWord.exampleEnglish}</p>
                        <div className="border-t border-border pt-2">
                          <p className="text-xs text-muted-foreground"><span className="font-medium" style={{ color: "hsl(var(--muted-foreground))" }}>Note: </span>{currentWord.notes}</p>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* ── Standard mode ─────────────────────────────────────────────────── */}
        {mode === "standard" && (
          <div
            className={cn(
              "w-full max-w-md aspect-[3/4] relative transition-all duration-500 transform-style-3d cursor-pointer",
              isFlipped ? "rotate-y-180" : ""
            )}
            onClick={() => setIsFlipped(!isFlipped)}
          >
            {/* Front — glass card */}
            <div className="absolute inset-0 backface-hidden rounded-xl p-8 flex flex-col items-center justify-center text-center glass-card transition-colors">
              {isKnown && <div className="absolute inset-0 rounded-xl pointer-events-none" style={{ background: "rgba(240,242,244,0.07)" }} />}
              <div className="flex items-center justify-end w-full absolute top-5 px-5">
                <MasteryBadge />
              </div>
              {isKnown && <span className="absolute top-5 right-5 text-green-400"><CheckCircle2 className="w-4 h-4" /></span>}
              <div className="absolute bottom-5 right-5" onClick={e => e.stopPropagation()}>
                <SpeakButton text={currentWord.chinese} size="md" />
              </div>
              <div
                className="font-serif font-bold mb-4 mt-6 cursor-pointer hover:opacity-80 transition-opacity select-none leading-none"
                style={{ color: "hsl(var(--card-foreground))", fontSize: chineseCharFontSize(currentWord.chinese) }}
                onClick={e => { e.stopPropagation(); speak(currentWord.chinese); }}
                title="Click to hear pronunciation"
              >{currentWord.chinese}</div>
              {hidePinyin ? (
                <p className="text-xs text-muted-foreground/50">pinyin hidden</p>
              ) : difficulty.showPinyinOnFlashcardFront ? (
                <p className="text-base" style={{ color: "rgba(206,255,0,0.75)" }}>{currentWord.pinyin}</p>
              ) : (
                <p className="text-xs text-muted-foreground/50">pinyin hidden — Wolf mode</p>
              )}
              <p className="text-xs text-muted-foreground/70 mt-10">Tap to reveal</p>
            </div>
            {/* Back — glass card */}
            <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-xl p-6 flex flex-col items-center justify-center text-center glass-card"
              style={{ borderColor: "hsl(var(--primary) / 0.35)" }}>
              {isKnown && <div className="absolute inset-0 rounded-xl pointer-events-none" style={{ background: "rgba(240,242,244,0.07)" }} />}
              <div className="flex items-center gap-2 mb-1" onClick={e => e.stopPropagation()}>
                <div
                  className="text-4xl font-serif font-bold cursor-pointer hover:opacity-80 transition-opacity select-none"
                  style={{ color: "hsl(var(--card-foreground))" }}
                  onClick={() => speak(currentWord.chinese)}
                  title="Click to hear pronunciation"
                >{currentWord.chinese}</div>
                <SpeakButton text={currentWord.chinese} size="sm" />
              </div>
              {!hidePinyin && <div className="text-base mb-3" style={{ color: "rgba(206,255,0,0.75)" }}>{currentWord.pinyin}</div>}
              <div className="w-12 h-px bg-border mb-3" />
              <div className="text-3xl font-bold text-white mb-3">{currentWord.english}</div>
              <button
                className="flex items-center gap-1.5 text-xs text-muted-foreground/70 hover:text-foreground/70 transition-colors mb-2"
                onClick={e => { e.stopPropagation(); setShowDetails(s => !s); }}
              >
                {showDetails ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                {showDetails ? "Hide details" : "Example & notes"}
              </button>
              {showDetails && (
                <div className="rounded-lg p-4 w-full text-left space-y-2" style={{ background: "hsl(var(--muted))", border: "1px solid hsl(var(--border))" }}>
                  <div className="flex items-start justify-between gap-2" onClick={e => e.stopPropagation()}>
                    <p className="text-sm text-foreground/80">{currentWord.example}</p>
                    <SpeakButton text={currentWord.example} size="sm" className="shrink-0 mt-0.5" />
                  </div>
                  <p className="text-xs text-muted-foreground">{currentWord.examplePinyin}</p>
                  <p className="text-xs text-muted-foreground/70">{currentWord.exampleEnglish}</p>
                  <div className="border-t border-border pt-2">
                    <p className="text-xs text-muted-foreground"><span className="font-medium" style={{ color: "hsl(var(--muted-foreground))" }}>Note: </span>{currentWord.notes}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* ── Controls ─────────────────────────────────────────────────────── */}
      <div className="max-w-md mx-auto w-full space-y-3">
        <div className="flex items-center justify-between rounded-lg px-4 py-2 glass-card">
          <button onClick={handlePrev} className="w-10 h-10 flex items-center justify-center rounded text-muted-foreground hover:text-white/80 transition-colors">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <span className="text-sm text-muted-foreground">{currentIndex + 1} / {filteredWords.length}</span>
          <button onClick={handleNext} className="w-10 h-10 flex items-center justify-center rounded text-muted-foreground hover:text-white/80 transition-colors">
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Write mode: only show assess buttons after reveal */}
        {mode === "write" ? (
          writeRevealed ? (
            <div className="grid grid-cols-2 gap-3">
              <button onClick={handleLearning} className="py-3 px-4 flex items-center justify-center gap-2 font-medium text-sm rounded-lg transition-colors text-muted-foreground glass-card">
                <RotateCcw className="w-4 h-4" /> Try Again
              </button>
              <button onClick={handleKnown} className={cn("py-3 px-4 flex items-center justify-center gap-2 font-medium text-sm rounded-lg border border-green-600/30 bg-green-500/10 text-green-600 hover:bg-green-500/20 transition-colors", glowKnown ? "animate-lime-pulse" : "")}>
                <CheckCircle2 className="w-4 h-4" /> Got It
              </button>
            </div>
          ) : (
            <p className="text-center text-xs text-muted-foreground/50">
              Draw the character, then reveal to check your answer.
            </p>
          )
        ) : (
          <div className="grid grid-cols-2 gap-3">
            <button onClick={handleLearning} className="py-3 px-4 flex items-center justify-center gap-2 font-medium text-sm rounded-lg transition-colors text-muted-foreground glass-card">
              <RotateCcw className="w-4 h-4" /> Still Learning
            </button>
            <button onClick={handleKnown} className={cn("py-3 px-4 flex items-center justify-center gap-2 font-medium text-sm rounded-lg border border-green-600/30 bg-green-500/10 text-green-600 hover:bg-green-500/20 transition-colors", glowKnown ? "animate-lime-pulse" : "")}>
              <CheckCircle2 className="w-4 h-4" /> Got It
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
