export function minimumDifference(nums: number[], k: number): number {
  const a = [...nums].sort((x, y) => x - y);
  let best = Infinity;
  for (let i = 0; i + k - 1 < a.length; i++) best = Math.min(best, a[i + k - 1] - a[i]);
  return best;
}
