import { Link, useLocation } from "wouter";
import { useEffect, type ComponentType } from "react";
import { cn } from "@/lib/utils";
import { useDifficulty, DifficultyLevel } from "@/hooks/use-difficulty";
import { BookOpen, Library, Trophy, MessageSquare, Terminal, Users, BrainCircuit, Music, Home, BarChart2 } from "lucide-react";

// ── Warm slate color system (Airly mid-tone dark) ─────────────
const LIGHT_FROM_ABOVE  = "radial-gradient(ellipse at 50% 0%, rgba(255,255,255,0.04) 0%, transparent 60%)";

// Tier 1 — brightest warm dark: Cards, Review, Phrases (#3D5266)
const BASE_WARM_BRIGHT  = "radial-gradient(ellipse 110% 65% at 50% 0%, #4A6070 0%, #3D5266 45%, #344860 100%)";
// Tier 2 — medium warm: Simulations, Tones (#2A3D52)
const BASE_WARM_MID     = "radial-gradient(ellipse 110% 65% at 50% 0%, #334558 0%, #2A3D52 45%, #243442 100%)";
// Tier 3 — home base (#243442)
const BASE_HOME         = "radial-gradient(ellipse 110% 65% at 50% 0%, #2E4258 0%, #243442 45%, #1E2D3A 100%)";

const UNIFIED_HTML_BG   = "#243442";

// Top-center glow — all dark pages, optimised for mobile visibility
const TOP_GLOW = "radial-gradient(ellipse 120% 50% at 50% -5%, rgba(255,255,255,0.13) 0%, transparent 60%)";

// Light pages — Dictionary and Stats use bright #F0F2F4 base
const LIGHT_ROUTES = new Set(["/words", "/analytics"]);

function getPageBg(location: string): string {
  if (location === "/words") return [
    "radial-gradient(ellipse 80% 50% at 50% 0%, rgba(200,241,53,0.06) 0%, transparent 60%)",
    "radial-gradient(ellipse 60% 40% at 80% 80%, rgba(61,82,102,0.06) 0%, transparent 50%)",
    "#EEF2F7",
  ].join(", ");
  if (location === "/analytics") return "#EEF2F7";
  // Darkest focus-mode pages — Quiz & Match
  if (location === "/quiz" || location === "/match") return [
    "radial-gradient(ellipse 60% 40% at 50% 0%, rgba(255,255,255,0.07) 0%, transparent 70%)",
    "#1E2D3A",
  ].join(", ");
  // Medium warm — Simulations & Tones
  if (location === "/simulations") return [
    "radial-gradient(ellipse 70% 40% at 50% 0%, rgba(255,255,255,0.07) 0%, transparent 65%)",
    `${TOP_GLOW}`,
    `${BASE_WARM_MID}`,
  ].join(", ");
  if (location === "/tones") return [
    "radial-gradient(ellipse 70% 40% at 50% 0%, rgba(255,255,255,0.08) 0%, transparent 65%)",
    `${TOP_GLOW}`,
    `${BASE_WARM_MID}`,
  ].join(", ");
  // Bright warm — Cards, Review, Phrases
  if (location === "/flashcards" || location === "/review") return [
    `${TOP_GLOW}`,
    `${LIGHT_FROM_ABOVE}`,
    `${BASE_WARM_BRIGHT}`,
  ].join(", ");
  if (location === "/phrases") return [
    "radial-gradient(ellipse 60% 30% at 50% 100%, rgba(200,241,53,0.04) 0%, transparent 70%)",
    `${TOP_GLOW}`,
    `${LIGHT_FROM_ABOVE}`,
    `${BASE_WARM_BRIGHT}`,
  ].join(", ");
  // Default — home and everything else (#243442)
  return `${TOP_GLOW}, ${LIGHT_FROM_ABOVE}, ${BASE_HOME}`;
}

const NAV_DARK = "rgba(16, 26, 38, 0.92)";
const NAV_BLUR = "blur(20px)";
const NAV_BORDER = "1px solid rgba(255,255,255,0.08)";

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const { level, setDifficulty } = useDifficulty();

  useEffect(() => {
    document.documentElement.style.background = UNIFIED_HTML_BG;
    document.documentElement.style.transition = "background 0.4s ease";
  }, []);

  const navItems: { href: string; label: string; icon: ComponentType<{ className?: string }>; mobileHide?: boolean }[] = [
    { href: "/flashcards",  label: "Cards",      icon: BookOpen },
    { href: "/review",      label: "Review",     icon: BrainCircuit },
    { href: "/tones",       label: "Tones",      icon: Music },
    { href: "/quiz",        label: "Quiz",       icon: Trophy },
    { href: "/match",       label: "Match",      icon: Library },
    { href: "/phrases",     label: "Phrases",    icon: MessageSquare },
    { href: "/simulations", label: "Practice",   icon: Users },
    { href: "/words",       label: "Dictionary", icon: Terminal },
    { href: "/analytics",   label: "Stats",      icon: BarChart2 },
  ];

  const diffLabels: Record<DifficultyLevel, string> = { 1: "Recruit", 2: "Analyst", 3: "Wolf" };

  return (
    <div
      className="min-h-dvh"
      style={{ background: getPageBg(location), transition: "background 0.4s ease" }}
    >

      {/* ── Desktop header ── */}
      <header
        className="hidden md:block sticky top-0 z-50 w-full"
        style={{
          background: NAV_DARK,
          backdropFilter: NAV_BLUR,
          WebkitBackdropFilter: NAV_BLUR,
          borderBottom: NAV_BORDER,
          paddingLeft: "env(safe-area-inset-left)",
          paddingRight: "env(safe-area-inset-right)",
        }}
      >
        <div className="container mx-auto px-4 h-14 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              href="/"
              className="text-[11px] font-bold tracking-[0.2em] uppercase transition-opacity hover:opacity-80 active:opacity-60 cursor-pointer"
              style={{ color: "rgba(255,255,255,0.55)" }}
              title="Home"
            >
              ICY Terminal
            </Link>
          </div>
          <nav className="flex items-center gap-0 overflow-x-auto">
            {navItems.map((item, idx) => {
              const isActive = location === item.href || (item.href !== "/" && location.startsWith(item.href));
              // Group dividers: after Tones (idx 2), after Match (idx 4), after Practice (idx 6)
              const showDivider = idx === 3 || idx === 5 || idx === 7;
              return (
                <div key={item.href} className="flex items-center">
                  {showDivider && (
                    <div
                      aria-hidden="true"
                      className="w-px h-4 mx-1 shrink-0"
                      style={{ background: "rgba(255,255,255,0.10)" }}
                    />
                  )}
                  <Link
                    href={item.href}
                    className={cn(
                      "px-3 py-1.5 text-xs lg:text-sm font-medium rounded-full transition-all whitespace-nowrap",
                      isActive ? "glass-pill" : ""
                    )}
                    style={!isActive ? { color: "rgba(255,255,255,0.48)" } : {}}
                  >
                    {item.label}
                  </Link>
                </div>
              );
            })}
          </nav>
          <div className="flex items-center gap-2 shrink-0">
            <div className="w-px h-4 bg-border" />
            <div className="flex items-center gap-0.5">
              {([1, 2, 3] as DifficultyLevel[]).map((l) => (
                <button
                  key={l}
                  onClick={() => setDifficulty(l)}
                  className={cn(
                    "px-2.5 py-1 text-xs font-medium rounded-full transition-all",
                    level === l ? "glass-pill" : ""
                  )}
                  style={level === l
                    ? { border: "1px solid rgba(200,241,53,0.65)", boxShadow: "0 0 0 1px rgba(200,241,53,0.20), 0 0 14px rgba(200,241,53,0.22), inset 0 0 8px rgba(200,241,53,0.06)" }
                    : { color: "rgba(255,255,255,0.42)" }
                  }
                >
                  {diffLabels[l]}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* ── Mobile sticky top bar ── */}
      <div
        className="md:hidden sticky top-0 z-50 w-full"
        style={{
          paddingTop: "env(safe-area-inset-top)",
          paddingLeft: "max(1rem, env(safe-area-inset-left))",
          paddingRight: "max(1rem, env(safe-area-inset-right))",
          background: NAV_DARK,
          backdropFilter: NAV_BLUR,
          WebkitBackdropFilter: NAV_BLUR,
          borderBottom: NAV_BORDER,
        }}
      >
        <div className="flex items-center justify-between h-10">
          <Link
            href="/"
            className="text-[10px] font-bold tracking-[0.2em] uppercase transition-opacity active:opacity-50"
            style={{ color: "rgba(255,255,255,0.55)" }}
          >
            ICY Terminal
          </Link>
          <div className="flex items-center gap-0.5">
            {([1, 2, 3] as DifficultyLevel[]).map((l) => (
              <button
                key={l}
                onClick={() => setDifficulty(l)}
                className={cn(
                  "px-3 py-1 text-[11px] font-semibold rounded-full transition-all",
                  level === l ? "glass-pill text-white" : ""
                )}
                style={level === l
                  ? { border: "1px solid rgba(200,241,53,0.65)", boxShadow: "0 0 0 1px rgba(200,241,53,0.20), 0 0 14px rgba(200,241,53,0.22), inset 0 0 8px rgba(200,241,53,0.06)" }
                  : { color: "rgba(255,255,255,0.38)" }
                }
              >
                {diffLabels[l]}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Page content ── */}
      <main
        key={level}
        className="container mx-auto"
        style={{
          paddingTop: "1rem",
          paddingLeft: "max(1rem, env(safe-area-inset-left))",
          paddingRight: "max(1rem, env(safe-area-inset-right))",
          paddingBottom: "calc(5.5rem + env(safe-area-inset-bottom))",
        } as React.CSSProperties}
      >
        {children}
      </main>

      {/* ── Mobile bottom nav ── */}
      <nav
        className="md:hidden fixed bottom-0 left-0 right-0 z-50"
        style={{
          paddingLeft: "max(0.5rem, env(safe-area-inset-left))",
          paddingRight: "max(0.5rem, env(safe-area-inset-right))",
          paddingTop: "0.4rem",
          paddingBottom: "max(0.4rem, env(safe-area-inset-bottom))",
          background: NAV_DARK,
          backdropFilter: NAV_BLUR,
          WebkitBackdropFilter: NAV_BLUR,
          borderTop: NAV_BORDER,
        }}
      >
        <div className="flex items-stretch">
          <Link
            href="/"
            className={cn(
              "flex-1 flex flex-col items-center justify-center gap-0.5 py-1 landscape:py-0.5 rounded-xl transition-all",
              location === "/" ? "text-white" : "text-white/35 active:text-white/60"
            )}
          >
            <div className={cn(
              "flex items-center justify-center w-7 h-7 landscape:w-6 landscape:h-6 rounded-xl transition-all",
              location === "/" ? "bg-primary" : ""
            )}>
              <Home className="w-[16px] h-[16px] landscape:w-[13px] landscape:h-[13px]" />
            </div>
            <span className={cn(
              "text-[7px] font-medium leading-none transition-all landscape:hidden",
              location === "/" ? "opacity-100" : "opacity-0"
            )}>
              Home
            </span>
          </Link>

          {navItems.filter(i => !i.mobileHide).map((item) => {
            const Icon = item.icon;
            const isActive = location === item.href || (item.href !== "/" && location.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex-1 flex flex-col items-center justify-center gap-0.5 py-1 landscape:py-0.5 rounded-xl transition-all",
                  isActive ? "text-white" : "text-white/35 active:text-white/60"
                )}
              >
                <div className={cn(
                  "flex items-center justify-center w-7 h-7 landscape:w-6 landscape:h-6 rounded-xl transition-all",
                  isActive ? "bg-primary" : ""
                )}>
                  <Icon className="w-[16px] h-[16px] landscape:w-[13px] landscape:h-[13px]" />
                </div>
                <span className={cn(
                  "text-[7px] font-medium leading-none transition-all landscape:hidden",
                  isActive ? "opacity-100" : "opacity-0"
                )}>
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
