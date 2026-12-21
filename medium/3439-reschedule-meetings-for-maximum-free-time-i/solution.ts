export function maxFreeTime(eventTime: number, k: number, startTime: number[], endTime: number[]): number {
  const n = startTime.length;
  // gaps[i] = free time before meeting i; gaps[n] = free time after the last one
  const gaps: number[] = new Array(n + 1);
  gaps[0] = startTime[0];
  for (let i = 1; i < n; i++) gaps[i] = startTime[i] - endTime[i - 1];
  gaps[n] = eventTime - endTime[n - 1];
  const w = Math.min(k + 1, n + 1); // moving k meetings merges k + 1 neighbouring gaps
  let cur = 0;
  for (let i = 0; i < w; i++) cur += gaps[i];
  let best = cur;
  for (let i = w; i <= n; i++) {
    cur += gaps[i] - gaps[i - w];
    best = Math.max(best, cur);
  }
  return best;
}
