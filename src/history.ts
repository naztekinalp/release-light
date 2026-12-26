export interface HistoricalRelease {
  version: string;
  score: number;
  decision: string;
  date: string;
}

export function trend(history: HistoricalRelease[]): string {
  if (history.length < 2) return 'Not enough data';
  const last = history[history.length - 1].score;
  const prev = history[history.length - 2].score;
  return last > prev ? 'Improving' : last < prev ? 'Declining' : 'Stable';
}
