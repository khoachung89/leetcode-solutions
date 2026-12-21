export function minCost(nums1: number[], nums2: number[]): number {
  const total = new Map<number, number>();
  const inFirst = new Map<number, number>();
  for (const x of nums1) {
    total.set(x, (total.get(x) ?? 0) + 1);
    inFirst.set(x, (inFirst.get(x) ?? 0) + 1);
  }
  for (const x of nums2) total.set(x, (total.get(x) ?? 0) + 1);
  let moves = 0;
  for (const [value, c] of total) {
    if (c % 2 === 1) return -1; // cannot split this value evenly
    // nums1 must end with c / 2 copies; each surplus copy has to cross once.
    moves += Math.max(0, (inFirst.get(value) ?? 0) - c / 2);
  }
  return moves;
}
