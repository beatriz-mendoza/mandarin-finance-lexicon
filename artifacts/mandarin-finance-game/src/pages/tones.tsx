import { useState, useEffect, CSSProperties } from "react";
import { vocabularyData, VocabularyWord } from "@/data/vocabulary";
import { useSpeech } from "@/hooks/use-speech";
import { cn, chineseCharFontSize } from "@/lib/utils";
import { Volume2, RefreshCcw, Music, ChevronDown, ChevronUp, Zap } from "lucide-react";
import { useConfetti } from "@/hooks/use-confetti";
import { trackAnswer } from "@/hooks/use-errors";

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

const TONED_TO_BASE: Record<string, [string, number]> = {
  'ā':['a',1],'ē':['e',1],'ī':['i',1],'ō':['o',1],'ū':['u',1],'ǖ':['ü',1],
  'á':['a',2],'é':['e',2],'í':['i',2],'ó':['o',2],'ú':['u',2],'ǘ':['ü',2],
  'ǎ':['a',3],'ě':['e',3],'ǐ':['i',3],'ǒ':['o',3],'ǔ':['u',3],'ǚ':['ü',3],
  'à':['a',4],'è':['e',4],'ì':['i',4],'ò':['o',4],'ù':['u',4],'ǜ':['ü',4],
};
const BASE_TO_TONED: Record<string, Record<number,string>> = {
  a:{1:'ā',2:'á',3:'ǎ',4:'à',5:'a'}, e:{1:'ē',2:'é',3:'ě',4:'è',5:'e'},
  i:{1:'ī',2:'í',3:'ǐ',4:'ì',5:'i'}, o:{1:'ō',2:'ó',3:'ǒ',4:'ò',5:'o'},
  u:{1:'ū',2:'ú',3:'ǔ',4:'ù',5:'u'}, ü:{1:'ǖ',2:'ǘ',3:'ǚ',4:'ǜ',5:'ü'},
};

function getToneNumber(pinyin: string): number {
  for (const ch of pinyin) {
    if (TONED_TO_BASE[ch]) return TONED_TO_BASE[ch][1];
  }
  return 5;
}

function changeTone(pinyin: string, newTone: number): string {
  let changed = false;
  return Array.from(pinyin).map(ch => {
    if (!changed && TONED_TO_BASE[ch]) {
      const [base] = TONED_TO_BASE[ch];
      changed = true;
      return BASE_TO_TONED[base]?.[newTone] ?? ch;
    }
    if (!changed && 'aeiouüāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ'.includes(ch)) {
      changed = true;
      return BASE_TO_TONED[ch]?.[newTone] ?? ch;
    }
    return ch;
  }).join('');
}

function generateOptions(pinyin: string): string[] {
  const correct = getToneNumber(pinyin);
  const wrongs = [1,2,3,4].filter(t => t !== correct).sort(() => Math.random() - 0.5).slice(0,3);
  return [pinyin, ...wrongs.map(t => changeTone(pinyin, t))].sort(() => Math.random() - 0.5);
}

const eligibleWords = vocabularyData.filter(w => w.chinese.length <= 2 && w.pinyin.split(' ').length <= 2);

const ROUND_SIZE = 10;
const BEST_KEY_TONES = 'wsm_tones_best';

function loadBest(key: string): number {
  try { return parseInt(localStorage.getItem(key) || '0') || 0; } catch { return 0; }
}
function saveBest(key: string, score: number) {
  try { localStorage.setItem(key, String(score)); } catch {}
}

// ── Sandhi data ────────────────────────────────────────────────
interface SandhiItem {
  particle: string;
  companion: string;
  companionPinyin: string;
  companionTone: number;
  companionEnglish: string;
  full: string;
  fullPinyin: string;
  correctParticle: string;
  options: string[];
  note: string;
}

const SANDHI_ITEMS: SandhiItem[] = [
  { particle: '不', companion: '对', companionPinyin: 'duì', companionTone: 4, companionEnglish: 'correct', full: '不对', fullPinyin: 'bú duì', correctParticle: 'bú', options: ['bū','bú','bǔ','bù'], note: '不 (4th) before a 4th-tone syllable → becomes 2nd tone (bú)' },
  { particle: '不', companion: '是', companionPinyin: 'shì', companionTone: 4, companionEnglish: 'to be', full: '不是', fullPinyin: 'bú shì', correctParticle: 'bú', options: ['bū','bú','bǔ','bù'], note: '不 (4th) before a 4th-tone syllable → becomes 2nd tone (bú)' },
  { particle: '不', companion: '变', companionPinyin: 'biàn', companionTone: 4, companionEnglish: 'change', full: '不变', fullPinyin: 'bú biàn', correctParticle: 'bú', options: ['bū','bú','bǔ','bù'], note: '不 (4th) before a 4th-tone syllable → becomes 2nd tone (bú)' },
  { particle: '不', companion: '必', companionPinyin: 'bì', companionTone: 4, companionEnglish: 'not necessary', full: '不必', fullPinyin: 'bú bì', correctParticle: 'bú', options: ['bū','bú','bǔ','bù'], note: '不 (4th) before a 4th-tone syllable → becomes 2nd tone (bú)' },
  { particle: '不', companion: '能', companionPinyin: 'néng', companionTone: 2, companionEnglish: 'can', full: '不能', fullPinyin: 'bù néng', correctParticle: 'bù', options: ['bū','bú','bǔ','bù'], note: '不 before a 2nd-tone syllable → stays 4th tone (bù)' },
  { particle: '不', companion: '好', companionPinyin: 'hǎo', companionTone: 3, companionEnglish: 'good', full: '不好', fullPinyin: 'bù hǎo', correctParticle: 'bù', options: ['bū','bú','bǔ','bù'], note: '不 before a 3rd-tone syllable → stays 4th tone (bù)' },
  { particle: '不', companion: '高', companionPinyin: 'gāo', companionTone: 1, companionEnglish: 'high', full: '不高', fullPinyin: 'bù gāo', correctParticle: 'bù', options: ['bū','bú','bǔ','bù'], note: '不 before a 1st-tone syllable → stays 4th tone (bù)' },
  { particle: '一', companion: '致', companionPinyin: 'zhì', companionTone: 4, companionEnglish: 'unanimous', full: '一致', fullPinyin: 'yí zhì', correctParticle: 'yí', options: ['yī','yí','yǐ','yì'], note: '一 (1st) before a 4th-tone syllable → becomes 2nd tone (yí)' },
  { particle: '一', companion: '旦', companionPinyin: 'dàn', companionTone: 4, companionEnglish: 'once/if', full: '一旦', fullPinyin: 'yí dàn', correctParticle: 'yí', options: ['yī','yí','yǐ','yì'], note: '一 (1st) before a 4th-tone syllable → becomes 2nd tone (yí)' },
  { particle: '一', companion: '般', companionPinyin: 'bān', companionTone: 1, companionEnglish: 'general/typical', full: '一般', fullPinyin: 'yì bān', correctParticle: 'yì', options: ['yī','yí','yǐ','yì'], note: '一 (1st) before a 1st-tone syllable → becomes 4th tone (yì)' },
  { particle: '一', companion: '年', companionPinyin: 'nián', companionTone: 2, companionEnglish: 'year', full: '一年', fullPinyin: 'yì nián', correctParticle: 'yì', options: ['yī','yí','yǐ','yì'], note: '一 (1st) before a 2nd-tone syllable → becomes 4th tone (yì)' },
  { particle: '一', companion: '点', companionPinyin: 'diǎn', companionTone: 3, companionEnglish: 'a little', full: '一点', fullPinyin: 'yì diǎn', correctParticle: 'yì', options: ['yī','yí','yǐ','yì'], note: '一 (1st) before a 3rd-tone syllable → becomes 4th tone (yì)' },
];

const SANDHI_TONE_LABELS: Record<number, string> = { 1: '1st', 2: '2nd', 3: '3rd', 4: '4th' };

// ── Sandhi game component ───────────────────────────────────────
function SandhiGame() {
  const { speak } = useSpeech();
  const { fire: fireConfetti } = useConfetti();
  const [items, setItems] = useState(() => shuffle(SANDHI_ITEMS).slice(0, 8));
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const [popCorrect, setPopCorrect] = useState(false);

  const current = items[idx];

  useEffect(() => {
    if (current) {
      setSelected(null);
      const t = setTimeout(() => speak(current.full), 300);
      return () => clearTimeout(t);
    }
  }, [idx, current]);

  const pick = (opt: string) => {
    if (selected) return;
    setSelected(opt);
    const isCorrect = opt === current.correctParticle;
    if (isCorrect) {
      setScore(s => s + 1);
      fireConfetti();
      setPopCorrect(true);
      setTimeout(() => setPopCorrect(false), 400);
    }
    setTimeout(() => {
      if (idx + 1 >= items.length) {
        setDone(true);
      } else {
        setIdx(i => i + 1);
      }
    }, isCorrect ? 400 : 1600);
  };

  const restart = () => {
    setItems(shuffle(SANDHI_ITEMS).slice(0, 8));
    setIdx(0);
    setScore(0);
    setSelected(null);
    setDone(false);
  };

  if (done) {
    const pct = Math.round((score / items.length) * 100);
    return (
      <div className="flex flex-col items-center pt-6 text-center gap-5">
        <div
          className="w-14 h-14 rounded-full flex items-center justify-center"
          style={{ background: "rgba(200,241,53,0.10)", border: "1px solid rgba(200,241,53,0.25)" }}
        >
          <Zap className="w-7 h-7" style={{ color: "#CEFF00" }} />
        </div>
        <div>
          <div className="text-5xl font-serif font-bold text-primary mb-1">{score}<span className="text-2xl text-muted-foreground">/{items.length}</span></div>
          <p className="text-muted-foreground text-sm">
            {pct >= 80 ? "Excellent sandhi instincts." : pct >= 50 ? "Getting there. Try once more." : "Sandhi takes practice — keep going."}
          </p>
        </div>
        <button onClick={restart} className="flex items-center gap-2 bg-primary text-primary-foreground font-semibold px-6 py-2.5 rounded-lg hover:bg-primary/90 transition-colors text-sm">
          <RefreshCcw className="w-4 h-4" /> Try Again
        </button>
      </div>
    );
  }

  if (!current) return null;

  const toneNum = current.companionTone;

  return (
    <div className="space-y-4">
      {/* Progress */}
      <div
        className="w-full rounded-full overflow-hidden"
        style={{ height: "3px", background: "rgba(255,255,255,0.08)", borderRadius: "4px" }}
      >
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${(idx / items.length) * 100}%`, background: "#CEFF00" }}
        />
      </div>

      {/* Question card */}
      <div
        className="relative rounded-2xl p-6 flex flex-col items-center text-center gap-3 overflow-hidden"
        style={{
          background: "linear-gradient(145deg, rgba(255,255,255,0.11) 0%, rgba(255,255,255,0.04) 100%), rgba(96,112,128,0.22)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          border: "1px solid rgba(255,255,255,0.11)",
          boxShadow: "0 8px 36px rgba(36,48,64,0.55), inset 0 1px 0 rgba(255,255,255,0.08)",
        }}
      >
        <GridOverlay />

        <p className="relative text-[10px] font-semibold uppercase tracking-widest" style={{ color: "rgba(255,255,255,0.30)" }}>
          What tone does the particle take?
        </p>

        <div className="relative flex items-center gap-2">
          <span
            className="font-serif font-bold"
            style={{ fontSize: "3.5rem", color: "#CEFF00" }}
          >
            {current.particle}
          </span>
          <span
            className="font-serif font-bold"
            style={{ fontSize: "3.5rem", color: "rgba(255,255,255,0.90)" }}
          >
            {current.companion}
          </span>
        </div>

        <div className="relative space-y-1">
          <p className="text-sm font-medium" style={{ color: "rgba(255,255,255,0.60)" }}>
            "{current.companionEnglish}"
          </p>
          <p className="text-xs" style={{ color: "rgba(255,255,255,0.35)" }}>
            {current.companion} = {current.companionPinyin} ({SANDHI_TONE_LABELS[toneNum]} tone)
          </p>
        </div>

        {selected && (
          <div
            className="relative w-full rounded-xl px-4 py-2.5 text-center"
            style={{
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.10)",
            }}
          >
            <p className="text-xs" style={{ color: "rgba(255,255,255,0.55)" }}>{current.note}</p>
            <button
              onClick={() => speak(current.full)}
              className="mt-2 flex items-center gap-1.5 mx-auto text-[11px] px-3 py-1 rounded-full transition-opacity hover:opacity-80"
              style={{
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(206,255,0,0.40)",
                color: "rgba(255,255,255,0.65)",
              }}
            >
              <Volume2 className="w-3 h-3" style={{ color: "#CEFF00" }} />
              Hear: {current.fullPinyin}
            </button>
          </div>
        )}
      </div>

      {/* Option pills */}
      <div className="grid grid-cols-2 gap-3">
        {current.options.map(opt => {
          const isCorrect = opt === current.correctParticle;
          const isSelected = selected === opt;

          let pillStyle: CSSProperties;
          if (!selected) {
            pillStyle = {
              background: "rgba(255,255,255,0.07)",
              border: "1px solid rgba(255,255,255,0.12)",
              borderRadius: "50px",
              color: "rgba(255,255,255,0.88)",
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
            };
          } else if (isCorrect) {
            pillStyle = {
              background: "#F0F2F4",
              border: "1.5px solid rgba(206,255,0,0.80)",
              borderRadius: "50px",
              color: "#0D1B2A",
            };
          } else if (isSelected) {
            pillStyle = {
              background: "rgba(239,68,68,0.10)",
              border: "1.5px solid rgba(239,68,68,0.65)",
              borderRadius: "50px",
              color: "rgba(255,255,255,0.80)",
            };
          } else {
            pillStyle = {
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.06)",
              borderRadius: "50px",
              color: "rgba(255,255,255,0.22)",
            };
          }

          return (
            <button
              key={opt}
              disabled={!!selected}
              onClick={() => pick(opt)}
              className={cn(
                "py-4 px-4 text-xl font-semibold tracking-wide transition-all",
                !selected ? "hover:border-primary/50" : "",
                selected && isCorrect && isSelected && popCorrect ? "animate-lime-pulse" : ""
              )}
              style={pillStyle}
            >
              {opt}
            </button>
          );
        })}
      </div>

      <p className="text-center text-xs" style={{ color: "rgba(255,255,255,0.22)" }}>
        Audio plays automatically — listen, then pick the tone for {current.particle}
      </p>
    </div>
  );
}

// ── Sandhi rules reference ──────────────────────────────────────
function SandhiRules({ onPlay }: { onPlay: () => void }) {
  const { speak } = useSpeech();
  const rules = [
    {
      particle: '不',
      baseReading: 'bù (4th)',
      color: "#CEFF00",
      cases: [
        { condition: 'Before a 4th-tone syllable', result: 'bú (2nd tone)', examples: ['不是 bú shì', '不对 bú duì', '不必 bú bì'] },
        { condition: 'Before any other tone', result: 'bù (stays 4th)', examples: ['不能 bù néng', '不好 bù hǎo', '不高 bù gāo'] },
      ],
    },
    {
      particle: '一',
      baseReading: 'yī (1st)',
      color: "rgba(147,197,253,0.90)",
      cases: [
        { condition: 'Before a 4th-tone syllable', result: 'yí (2nd tone)', examples: ['一致 yí zhì', '一旦 yí dàn'] },
        { condition: 'Before 1st, 2nd, or 3rd tone', result: 'yì (4th tone)', examples: ['一般 yì bān', '一年 yì nián', '一点 yì diǎn'] },
        { condition: 'Ordinal / isolated number', result: 'yī (stays 1st)', examples: ['第一 dì yī', '一月 yī yuè'] },
      ],
    },
  ];

  return (
    <div className="space-y-4">
      <p className="text-sm" style={{ color: "rgba(255,255,255,0.48)" }}>
        Tone sandhi are systematic tone changes that occur when certain syllables appear before others. Mastering these helps your Mandarin sound natural to native speakers.
      </p>

      {rules.map(rule => (
        <div
          key={rule.particle}
          className="rounded-2xl overflow-hidden"
          style={{
            background: "linear-gradient(145deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0.03) 100%), rgba(96,112,128,0.20)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            border: "1px solid rgba(255,255,255,0.11)",
            boxShadow: "inset 0 1px 0 rgba(255,255,255,0.12), 0 8px 24px rgba(0,0,0,0.25)",
          }}
        >
          <div className="px-4 pt-4 pb-2 flex items-center gap-3">
            <span className="font-serif font-bold text-3xl" style={{ color: rule.color }}>{rule.particle}</span>
            <div>
              <p className="text-sm font-semibold" style={{ color: "rgba(255,255,255,0.82)" }}>
                Base reading: {rule.baseReading}
              </p>
            </div>
          </div>
          <div
            className="divide-y"
            style={{ borderColor: "rgba(255,255,255,0.06)" }}
          >
            {rule.cases.map((c, i) => (
              <div key={i} className="px-4 py-3 space-y-2">
                <div className="flex items-start justify-between gap-3">
                  <p className="text-xs" style={{ color: "rgba(255,255,255,0.45)" }}>{c.condition}</p>
                  <span
                    className="text-xs font-semibold px-2 py-0.5 rounded-full shrink-0"
                    style={{ background: "rgba(255,255,255,0.07)", color: rule.color }}
                  >
                    → {c.result}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {c.examples.map(ex => {
                    const [full, py] = ex.split(' ');
                    return (
                      <button
                        key={ex}
                        onClick={() => speak(full)}
                        className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs transition-opacity hover:opacity-70"
                        style={{
                          background: "rgba(255,255,255,0.07)",
                          border: "1px solid rgba(255,255,255,0.10)",
                          color: "rgba(255,255,255,0.72)",
                        }}
                      >
                        <span className="font-serif font-bold" style={{ color: rule.color }}>{full}</span>
                        <span style={{ color: "rgba(255,255,255,0.40)" }}>{py}</span>
                        <Volume2 className="w-3 h-3" style={{ color: "rgba(255,255,255,0.30)" }} />
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      <button
        onClick={onPlay}
        className="w-full py-3 rounded-2xl text-sm font-semibold transition-all hover:opacity-80"
        style={{ background: "#CEFF00", color: "#0a1a2a" }}
      >
        Start Sandhi Practice →
      </button>
    </div>
  );
}

// ── Sandhi tab (rules + game) ────────────────────────────────────
type SandhiPhase = 'rules' | 'game';

function SandhiSection() {
  const [phase, setPhase] = useState<SandhiPhase>('rules');
  return (
    <div className="max-w-md mx-auto space-y-4">
      <div className="flex items-center gap-2">
        <Zap className="w-5 h-5" style={{ color: "#CEFF00" }} />
        <h1 className="text-lg font-bold" style={{ color: "rgba(255,255,255,0.85)" }}>Tone Sandhi</h1>
      </div>
      {phase === 'rules'
        ? <SandhiRules onPlay={() => setPhase('game')} />
        : <>
            <button
              onClick={() => setPhase('rules')}
              className="text-xs transition-colors"
              style={{ color: "rgba(255,255,255,0.35)" }}
            >
              ← Back to rules
            </button>
            <SandhiGame />
          </>
      }
    </div>
  );
}

// ── Tone Drill (existing game) ──────────────────────────────────
function ToneDrill() {
  const [round, setRound] = useState(() => shuffle(eligibleWords).slice(0, ROUND_SIZE));
  const [index, setIndex] = useState(0);
  const [options, setOptions] = useState<string[]>([]);
  const [selected, setSelected] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const [popCorrect, setPopCorrect] = useState(false);
  const [missedWords, setMissedWords] = useState<VocabularyWord[]>([]);
  const [showMissed, setShowMissed] = useState(false);
  const [bestSnapshot, setBestSnapshot] = useState<{ best: number; isNew: boolean } | null>(null);
  const { speak } = useSpeech();
  const { fire: fireConfetti } = useConfetti();

  const current = round[index];

  useEffect(() => {
    if (!current) return;
    setOptions(generateOptions(current.pinyin));
    setSelected(null);
    const timer = setTimeout(() => speak(current.chinese), 300);
    return () => clearTimeout(timer);
  }, [index, current]);

  const pick = (opt: string) => {
    if (selected) return;
    setSelected(opt);
    const isCorrect = opt === current.pinyin;
    const toneNum = getToneNumber(current.pinyin);
    trackAnswer({
      id: current.id,
      cat: current.category,
      m: 't',
      ts: Date.now(),
      ok: isCorrect,
      tone: toneNum,
      ch: current.chinese,
      en: current.english,
      py: current.pinyin,
    });
    if (isCorrect) {
      setScore(s => s + 1);
      fireConfetti();
      setPopCorrect(true);
      setTimeout(() => setPopCorrect(false), 400);
    } else {
      setMissedWords(prev => prev.some(w => w.id === current.id) ? prev : [...prev, current]);
    }
    setTimeout(() => {
      if (index + 1 >= ROUND_SIZE) {
        setDone(true);
      } else {
        setIndex(i => i + 1);
      }
    }, isCorrect ? 400 : 1000);
  };

  useEffect(() => {
    if (!done) { setBestSnapshot(null); return; }
    const prevBest = loadBest(BEST_KEY_TONES);
    const isNew = score > prevBest;
    if (isNew) saveBest(BEST_KEY_TONES, score);
    setBestSnapshot({ best: isNew ? score : prevBest, isNew });
  }, [done, score]);

  const restart = () => {
    setRound(shuffle(eligibleWords).slice(0, ROUND_SIZE));
    setIndex(0);
    setScore(0);
    setSelected(null);
    setDone(false);
    setMissedWords([]);
    setShowMissed(false);
  };

  if (done) {
    const pct = Math.round((score / ROUND_SIZE) * 100);
    const isNewBest = bestSnapshot?.isNew ?? false;
    const displayBest = bestSnapshot?.best ?? score;

    return (
      <div className="max-w-lg mx-auto flex flex-col items-center pt-10 sm:pt-16 text-center gap-5">
        <div
          className="w-16 h-16 rounded-full flex items-center justify-center"
          style={{ background: "rgba(200,241,53,0.10)", border: "1px solid rgba(200,241,53,0.25)" }}
        >
          <Music className="w-8 h-8" style={{ color: "#CEFF00" }} />
        </div>
        <div>
          <div className="text-5xl font-serif font-bold text-primary mb-1">{score}<span className="text-2xl text-muted-foreground">/{ROUND_SIZE}</span></div>
          <p className="text-muted-foreground text-sm">{pct >= 80 ? "Strong tones — keep it up." : pct >= 50 ? "Getting there. Practice makes perfect." : "Tones take time. Try again."}</p>
          {isNewBest && score > 0 && (
            <p className="text-xs font-semibold mt-2 text-primary">New personal best!</p>
          )}
          {!isNewBest && displayBest > 0 && (
            <p className="text-xs text-muted-foreground/60 mt-1">Personal best: {displayBest}/{ROUND_SIZE}</p>
          )}
        </div>

        {missedWords.length > 0 && (
          <div className="w-full bg-card border border-border rounded-xl overflow-hidden">
            <button
              onClick={() => setShowMissed(s => !s)}
              className="w-full flex items-center justify-between px-5 py-3 text-sm font-semibold text-foreground hover:bg-muted/50 transition-colors"
            >
              <span>{missedWords.length} tone{missedWords.length !== 1 ? "s" : ""} to revisit</span>
              {showMissed ? <ChevronUp className="w-4 h-4 text-muted-foreground" /> : <ChevronDown className="w-4 h-4 text-muted-foreground" />}
            </button>
            {showMissed && (
              <div className="border-t border-border divide-y divide-border">
                {missedWords.map(w => (
                  <div key={w.id} className="flex items-center justify-between px-5 py-3">
                    <span className="text-2xl font-serif font-bold text-primary">{w.chinese}</span>
                    <div className="text-right">
                      <p className="text-sm font-medium text-foreground">{w.english}</p>
                      <p className="text-xs text-muted-foreground">{w.pinyin}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        <button onClick={restart} className="flex items-center gap-2 bg-primary text-primary-foreground font-semibold px-6 py-2.5 rounded-lg hover:bg-primary/90 transition-colors text-sm">
          <RefreshCcw className="w-4 h-4" /> Play Again
        </button>
      </div>
    );
  }

  if (!current) return null;
  const progressPct = (index / ROUND_SIZE) * 100;

  return (
    <div className="max-w-md mx-auto space-y-4 md:space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Music className="w-5 h-5" style={{ color: "#CEFF00" }} />
          <h1 className="text-lg font-bold" style={{ color: "rgba(255,255,255,0.85)" }}>
            Tone Drill
          </h1>
        </div>
        <div className="flex items-baseline gap-0.5">
          <span className="font-extrabold tabular-nums" style={{ fontSize: "1.1rem", color: "rgba(255,255,255,0.90)" }}>{score}</span>
          <span style={{ color: "rgba(255,255,255,0.25)", fontSize: "0.95rem" }}>/</span>
          <span className="font-bold tabular-nums" style={{ fontSize: "1.1rem", color: "rgba(255,255,255,0.42)" }}>{index}</span>
        </div>
      </div>

      {/* Progress bar */}
      <div className="w-full overflow-hidden" style={{ height: "4px", borderRadius: "4px", background: "rgba(255,255,255,0.08)" }}>
        <div className="h-full rounded-full transition-all duration-500" style={{ width: `${progressPct}%`, background: "#CEFF00" }} />
      </div>

      {/* Character card with ambient lime glow */}
      <div className="relative">
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse 50% 30% at 50% 45%, rgba(200,241,53,0.05) 0%, transparent 70%)",
            transform: "scale(2)",
            borderRadius: "50%",
          }}
        />
      <div
        className="relative rounded-2xl p-8 flex flex-col items-center text-center gap-4 overflow-hidden"
        style={{
          background: "linear-gradient(145deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0.03) 100%), rgba(96,112,128,0.22)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          border: "1px solid rgba(255,255,255,0.11)",
          boxShadow: "inset 0 1px 0 rgba(255,255,255,0.12), 0 20px 40px rgba(0,0,0,0.30)",
        }}
      >
        <GridOverlay />
        <div
          className="relative font-serif font-bold cursor-pointer hover:opacity-80 transition-opacity select-none leading-none"
          style={{ color: "rgba(255,255,255,1.0)", fontSize: chineseCharFontSize(current.chinese) }}
          onClick={() => speak(current.chinese)}
          title="Click to hear pronunciation"
        >
          {current.chinese}
        </div>
        <p className="relative text-sm font-medium" style={{ color: "rgba(255,255,255,0.52)" }}>
          {current.english}
        </p>
        <button
          onClick={() => speak(current.chinese)}
          className="relative flex items-center gap-2 text-xs px-4 py-2 rounded-full transition-opacity hover:opacity-80"
          style={{
            background: "rgba(255,255,255,0.06)",
            border: "1px solid rgba(206,255,0,0.45)",
            color: "rgba(255,255,255,0.72)",
            backdropFilter: "blur(12px)",
          }}
        >
          <Volume2 className="w-3.5 h-3.5" style={{ color: "#CEFF00" }} />
          Play audio
        </button>
        <p className="relative text-xs" style={{ color: "rgba(255,255,255,0.28)" }}>
          Which pinyin has the correct tones?
        </p>
      </div>
      </div>

      {/* Answer pills */}
      <div className="grid grid-cols-2 gap-3">
        {options.map((opt) => {
          const isCorrect = opt === current.pinyin;
          const isSelected = selected === opt;

          let pillStyle: CSSProperties;
          if (!selected) {
            pillStyle = { background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: "50px", color: "rgba(255,255,255,0.88)", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)" };
          } else if (isCorrect) {
            pillStyle = { background: "#F0F2F4", border: "1.5px solid rgba(206,255,0,0.80)", borderRadius: "50px", color: "#0D1B2A" };
          } else if (isSelected) {
            pillStyle = { background: "rgba(239,68,68,0.10)", border: "1.5px solid rgba(239,68,68,0.65)", borderRadius: "50px", color: "rgba(255,255,255,0.80)" };
          } else {
            pillStyle = { background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "50px", color: "rgba(255,255,255,0.22)" };
          }

          return (
            <button
              key={opt}
              disabled={!!selected}
              onClick={() => pick(opt)}
              className={cn(
                "py-4 px-4 text-lg font-semibold transition-all tracking-wide",
                !selected ? "hover:border-primary/50" : "",
                selected && isCorrect && opt === selected && popCorrect ? "animate-lime-pulse" : ""
              )}
              style={pillStyle}
            >
              {opt}
            </button>
          );
        })}
      </div>

      <p className="text-center text-xs" style={{ color: "rgba(255,255,255,0.28)" }}>
        Audio plays automatically — focus on what you hear, not just what you see.
      </p>
    </div>
  );
}

// ── Page root ───────────────────────────────────────────────────
type TonePageMode = 'drill' | 'sandhi';

export default function Tones() {
  const [mode, setMode] = useState<TonePageMode>('drill');

  return (
    <div className="max-w-md mx-auto">
      {/* Compact centered mode toggle */}
      <div
        className="flex items-center"
        style={{
          width: "fit-content",
          margin: "0 auto",
          marginBottom: "16px",
          background: "rgba(255,255,255,0.06)",
          borderRadius: "50px",
          padding: "4px",
        }}
      >
        {(['drill', 'sandhi'] as const).map(m => (
          <button
            key={m}
            onClick={() => setMode(m)}
            className="px-4 py-1.5 text-xs font-semibold transition-all"
            style={mode === m ? {
              background: "rgba(255,255,255,0.16)",
              border: "1px solid rgba(200,241,53,0.60)",
              borderRadius: "50px",
              color: "rgba(255,255,255,0.95)",
            } : {
              borderRadius: "50px",
              color: "rgba(255,255,255,0.40)",
            }}
          >
            {m === 'drill' ? 'Tone Drill' : 'Sandhi'}
          </button>
        ))}
      </div>

      {mode === 'drill' ? <ToneDrill /> : <SandhiSection />}
    </div>
  );
}

function shuffle<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5);
}
