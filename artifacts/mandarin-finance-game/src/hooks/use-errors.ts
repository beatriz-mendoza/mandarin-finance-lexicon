const KEY = 'wsm_errors_v2';
const MAX = 1000;

export interface ErrorRecord {
  id: number;
  cat: string;
  m: 'q' | 't';
  ts: number;
  ok: boolean;
  tone?: number;
  ch?: string;
  en?: string;
  py?: string;
}

export function loadErrors(): ErrorRecord[] {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function trackAnswer(record: ErrorRecord): void {
  try {
    const records = loadErrors();
    records.push(record);
    if (records.length > MAX) records.splice(0, records.length - MAX);
    localStorage.setItem(KEY, JSON.stringify(records));
  } catch {}
}

export function clearErrors(): void {
  try { localStorage.removeItem(KEY); } catch {}
}
