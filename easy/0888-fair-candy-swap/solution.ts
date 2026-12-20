export function fairCandySwap(aliceSizes: number[], bobSizes: number[]): number[] {
  // After swapping x (Alice's) for y (Bob's) the totals match iff y - x = (sumB - sumA) / 2.
  const sum = (a: number[]) => a.reduce((s, v) => s + v, 0);
  const delta = (sum(bobSizes) - sum(aliceSizes)) / 2;
  const bob = new Set(bobSizes);
  for (const x of aliceSizes) {
    if (bob.has(x + delta)) return [x, x + delta];
  }
  return [];
}
