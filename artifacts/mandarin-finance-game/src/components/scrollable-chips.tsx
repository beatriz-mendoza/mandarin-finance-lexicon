import { useRef, useState, useEffect } from "react";
import { ChevronRight } from "lucide-react";

interface ScrollableChipsProps {
  children: React.ReactNode;
  fadeColor?: string;
}

export function ScrollableChips({ children, fadeColor }: ScrollableChipsProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [showArrow, setShowArrow] = useState(false);

  const checkOverflow = () => {
    const el = scrollRef.current;
    if (!el) return;
    setShowArrow(el.scrollWidth - el.scrollLeft - el.clientWidth > 8);
  };

  useEffect(() => {
    checkOverflow();
    window.addEventListener("resize", checkOverflow);
    return () => window.removeEventListener("resize", checkOverflow);
  }, []);

  const scrollForward = () => {
    scrollRef.current?.scrollBy({ left: 160, behavior: "smooth" });
  };

  const fade = fadeColor ?? "hsl(var(--background))";

  return (
    <div className="relative">
      <div
        ref={scrollRef}
        className="flex gap-1.5 overflow-x-auto pb-0.5 scrollbar-none"
        onScroll={checkOverflow}
      >
        {children}
        <div className="shrink-0 w-8" aria-hidden="true" />
      </div>

      {showArrow && (
        <button
          onClick={scrollForward}
          aria-label="Scroll filters"
          className="absolute right-0 top-0 bottom-0 flex items-center pl-8 pr-1 cursor-pointer hover:opacity-100 opacity-80 transition-opacity"
          style={{ background: `linear-gradient(to right, transparent, ${fade} 65%)` }}
        >
          <ChevronRight className="w-4 h-4 text-muted-foreground" />
        </button>
      )}
    </div>
  );
}
