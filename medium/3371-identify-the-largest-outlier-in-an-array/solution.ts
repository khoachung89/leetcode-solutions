export function getLargestOutlier(nums: number[]): number {
  let total = 0;
  const count = new Map<number, number>();
  for (const x of nums) {
    total += x;
    count.set(x, (count.get(x) ?? 0) + 1);
  }
  let best: number | null = null;
  for (const x of count.keys()) {
    const rest = total - x; // special numbers plus their sum = 2 * sum element
    if (rest % 2 !== 0) continue;
    const s = rest / 2;
    const need = s === x ? 2 : 1; // the sum element must be a different index
    if ((count.get(s) ?? 0) >= need && (best === null || x > best)) best = x;
  }
  return best as number;
}
