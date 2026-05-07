import { useState, useMemo, useEffect, useCallback } from "react";
import { vocabularyData } from "@/data/vocabulary";
import { useProgress } from "@/hooks/use-progress";
import { useSRS, MASTERY_CONFIG } from "@/hooks/use-srs";
import { useSpeech } from "@/hooks/use-speech";
import { Search, ArrowUp, ChevronDown } from "lucide-react";
import { SpeakButton } from "@/components/speak-button";
import { ScrollableChips } from "@/components/scrollable-chips";
import { cn } from "@/lib/utils";

export default function Words() {
  const { progress } = useProgress();
  const { getMastery } = useSRS();
  const { speak } = useSpeech();
  const [search, setSearch] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<Set<string>>(new Set());
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [expandedNotes, setExpandedNotes] = useState<Set<number>>(new Set());

  const toggleNote = useCallback((id: number) => {
    setExpandedNotes(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }, []);

  const toggleCategory = useCallback((cat: string) => {
    setSelectedCategories(prev => {
      const next = new Set(prev);
      next.has(cat) ? next.delete(cat) : next.add(cat);
      return next;
    });
  }, []);

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  const categories = useMemo(() => Array.from(new Set(vocabularyData.map(w => w.category))), []);

  const filteredWords = useMemo(() => {
    return vocabularyData.filter(word => {
      const matchesSearch =
        word.chinese.includes(search) ||
        word.pinyin.toLowerCase().includes(search.toLowerCase()) ||
        word.english.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = selectedCategories.size === 0 || selectedCategories.has(word.category);
      return matchesSearch && matchesCategory;
    }).sort((a, b) => a.english.localeCompare(b.english));
  }, [search, selectedCategories]);

  const allActive = selectedCategories.size === 0;

  return (
    <div className="max-w-4xl mx-auto">
      {/* Sticky header — title + search + filters all frozen at top */}
      <div
        className="sticky z-20 -mx-4 px-4 sm:-mx-6 sm:px-6 pb-3"
        style={{
          top: "env(safe-area-inset-top)",
          background: "rgba(238, 242, 247, 0.97)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          paddingTop: "max(0.75rem, env(safe-area-inset-top))",
          maskImage: "linear-gradient(to right, transparent 0%, black 3%, black 97%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 3%, black 97%, transparent 100%)",
          borderBottom: "1px solid rgba(0,0,0,0.07)",
        } as React.CSSProperties}
      >
        <div className="max-w-4xl mx-auto">
          {/* Title row */}
          <div className="flex items-baseline justify-between mb-3">
            <h1 className="text-xl font-serif font-bold" style={{ color: "#1A1A1A" }}>Dictionary</h1>
            <span className="text-xs" style={{ color: "#6B7B8A" }}>
              {filteredWords.length === vocabularyData.length
                ? `${vocabularyData.length} terms`
                : `${filteredWords.length} / ${vocabularyData.length}`}
            </span>
          </div>

          {/* Search input */}
          <div className="relative mb-3">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "#9BAABB" }} />
            <input
              type="text"
              placeholder="Search Chinese, pinyin, or English..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl text-sm focus:outline-none transition-colors"
              style={{
                background: "#FFFFFF",
                border: "1px solid #D8DCE0",
                color: "#1A1A1A",
                caretColor: "#CEFF00",
                boxShadow: "0 1px 4px rgba(0,0,0,0.05)",
              }}
            />
          </div>

          {/* Category chips */}
          <ScrollableChips>
            <button
              onClick={() => setSelectedCategories(new Set())}
              className="shrink-0 px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap"
              style={allActive
                ? { background: "#CEFF00", color: "#0D1B2A" }
                : { background: "rgba(30,45,61,0.08)", color: "#1A2A3A" }}
            >
              All
            </button>
            {categories.map(cat => {
              const active = selectedCategories.has(cat);
              return (
                <button
                  key={cat}
                  onClick={() => toggleCategory(cat)}
                  className="shrink-0 px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap"
                  style={active
                    ? { background: "#CEFF00", color: "#0D1B2A" }
                    : { background: "rgba(30,45,61,0.08)", color: "#1A2A3A" }}
                >
                  {cat}
                </button>
              );
            })}
          </ScrollableChips>
        </div>
      </div>

      <div className="mt-6" />

      {filteredWords.length === 0 ? (
        <div className="text-center py-16 rounded-xl" style={{ border: "1px dashed #C8D0D8" }}>
          <p className="text-sm" style={{ color: "#9BAABB" }}>No terms found.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredWords.map((word) => {
            const isKnown = progress.knownWords.includes(word.id);
            const mastery = getMastery(word.id);
            const masteryCfg = MASTERY_CONFIG[mastery];
            const detailOpen = expandedNotes.has(word.id);
            return (
              <div
                key={word.id}
                className="overflow-hidden transition-all"
                style={{
                  background: "rgba(255,255,255,0.88)",
                  border: "1px solid rgba(30,45,61,0.12)",
                  boxShadow: "0 2px 12px rgba(30,45,61,0.06), 0 1px 0 rgba(255,255,255,0.80)",
                  borderRadius: "20px",
                }}
              >
                {/* ── Character + info row — mirrors WoD modal ── */}
                <div className="p-5 flex items-start gap-4">
                  {/* Character tile — 64×64, lime bg */}
                  <div
                    className="rounded-2xl flex items-center justify-center shrink-0 cursor-pointer transition-all hover:scale-105 active:scale-95"
                    style={{
                      width: "4rem",
                      height: "4rem",
                      background: "#CEFF00",
                      boxShadow: "0 2px 8px rgba(0,0,0,0.10)",
                    }}
                    onClick={() => speak(word.chinese)}
                    title="Click to hear"
                  >
                    <span
                      className="font-serif font-bold leading-none text-center select-none"
                      style={{
                        color: "#0D1B2A",
                        whiteSpace: "nowrap",
                        fontSize:
                          word.chinese.length <= 2 ? "1.5rem" :
                          word.chinese.length === 3 ? "1.1rem" :
                          word.chinese.length === 4 ? "0.9rem" :
                          word.chinese.length === 5 ? "0.72rem" : "0.60rem",
                      }}
                    >
                      {word.chinese}
                    </span>
                  </div>

                  {/* English / pinyin / category + status row */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <h3 className="font-bold leading-snug" style={{ fontSize: "17px", color: "#1A1A1A" }}>{word.english}</h3>
                        <p className="mt-0.5" style={{ fontSize: "13px", color: "#6B7B8A" }}>{word.pinyin}</p>
                        <button
                          onClick={() => toggleCategory(word.category)}
                          className="inline-block mt-1.5 text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full"
                          style={selectedCategories.has(word.category)
                            ? { background: "#CEFF00", color: "#0D1B2A" }
                            : { background: "rgba(30,45,61,0.07)", color: "#4A5B6E", border: "1px solid rgba(30,45,61,0.14)" }}
                        >
                          {word.category}
                        </button>
                      </div>
                      {/* Status + audio — top-right cluster */}
                      <div className="flex flex-col items-end gap-1.5 shrink-0">
                        <SpeakButton text={word.chinese} size="md" light />
                        <span className={cn("flex items-center gap-1 text-[10px] font-medium", masteryCfg.color)}>
                          <span className={cn("w-1.5 h-1.5 rounded-full", masteryCfg.dot)} />
                          {masteryCfg.label}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* ── Hairline divider + "Show notes & example" toggle ── */}
                <button
                  onClick={() => toggleNote(word.id)}
                  className="w-full flex items-center gap-1.5 px-5 py-2.5 text-xs transition-colors"
                  style={{
                    borderTop: "1px solid rgba(0,0,0,0.07)",
                    color: "#6B7B8A",
                  }}
                >
                  <ChevronDown
                    className="w-3.5 h-3.5 shrink-0 transition-transform duration-200"
                    style={{ transform: detailOpen ? "rotate(180deg)" : "rotate(0deg)" }}
                  />
                  {detailOpen ? "Hide notes & example" : "Show notes & example"}
                </button>

                {/* ── Expanded: notes + example — same inset panels as WoD modal ── */}
                {detailOpen && (
                  <div className="px-5 pb-5 space-y-2.5">
                    <div
                      className="rounded-xl p-3.5 space-y-1"
                      style={{ background: "#F5F6F8", border: "1px solid #E5E8EC" }}
                    >
                      <p className="text-[10px] font-semibold uppercase tracking-widest mb-1.5" style={{ color: "#6B7B8A" }}>Notes</p>
                      <p className="text-sm leading-relaxed" style={{ color: "#1A1A1A" }}>{word.notes}</p>
                    </div>
                    <div
                      className="rounded-xl p-3.5 space-y-1.5"
                      style={{ background: "#F5F6F8", border: "1px solid #E5E8EC" }}
                    >
                      <p className="text-[10px] font-semibold uppercase tracking-widest mb-1.5" style={{ color: "#6B7B8A" }}>Example</p>
                      <p className="text-sm" style={{ color: "#1A1A1A" }}>{word.example}</p>
                      <p className="text-xs mt-1" style={{ color: "#6B7B8A" }}>{word.examplePinyin}</p>
                      <p className="text-xs" style={{ color: "#9BAABB" }}>{word.exampleEnglish}</p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Back to top */}
      <button
        onClick={scrollToTop}
        aria-label="Back to top"
        className={cn(
          "fixed bottom-[76px] right-4 md:bottom-6 md:right-6 z-50 flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold shadow-lg transition-all duration-300",
          showBackToTop ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 translate-y-4 pointer-events-none"
        )}
        style={{ background: "hsl(var(--primary))", color: "hsl(var(--primary-foreground))" }}
      >
        <ArrowUp className="w-4 h-4" />
        Back to top
      </button>
    </div>
  );
}
