export function earliestTime(tasks: number[][]): number {
  let best = Infinity;
  for (const [s, t] of tasks) best = Math.min(best, s + t);
  return best;
}
