import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Returns an inline font-size (rem) for a large Chinese character display
 * (flashcards front, quiz question, review front, tones card).
 * Scales down so even 6-char terms always fit on one line in the card.
 *   1-2 chars → 6rem  (≈text-8xl)
 *   3   chars → 4.5rem (≈text-7xl)
 *   4   chars → 3.75rem (≈text-6xl)
 *   5   chars → 3rem  (≈text-5xl)
 *   6-7 chars → 2.25rem (≈text-4xl)
 *   8+  chars → 1.875rem (≈text-3xl)
 */
export function chineseCharFontSize(text: string): string {
  const len = [...text].length;
  if (len <= 2) return "6rem";
  if (len <= 3) return "4.5rem";
  if (len <= 4) return "3.75rem";
  if (len <= 5) return "3rem";
  if (len <= 7) return "2.25rem";
  return "1.875rem";
}

/**
 * Returns an inline font-size (rem) for Chinese text inside a small match tile.
 * Tiles are ~150px wide on mobile (2-col grid with padding).
 *   1-2 chars → 1.875rem (≈text-3xl, 30px × 2 = 60px)
 *   3-4 chars → 1.5rem   (≈text-2xl, 24px × 4 = 96px)
 *   5-6 chars → 1.125rem (≈text-lg,  18px × 6 = 108px)
 *   7+  chars → 0.875rem (≈text-sm)
 */
export function chineseTileFontSize(text: string): string {
  const len = [...text].length;
  if (len <= 2) return "1.875rem";
  if (len <= 4) return "1.5rem";
  if (len <= 6) return "1.125rem";
  return "0.875rem";
}
