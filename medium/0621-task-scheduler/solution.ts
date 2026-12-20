export function leastInterval(tasks: string[], n: number): number {
  const counts = new Array<number>(26).fill(0);
  for (const t of tasks) counts[t.charCodeAt(0) - 65]++;
  const top = Math.max(...counts);
  const numTop = counts.filter((c) => c === top).length;
  // (top - 1) full frames of length n + 1, then a last row holding the most frequent tasks.
  const frames = (top - 1) * (n + 1) + numTop;
  return Math.max(frames, tasks.length);
}
