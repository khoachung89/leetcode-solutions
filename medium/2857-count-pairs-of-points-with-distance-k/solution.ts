export function countPairs(coordinates: number[][], k: number): number {
  const SHIFT = 2097152; // 2^21 > any coordinate XOR a small number
  const seen = new Map<number, number>(); // x * SHIFT + y -> how many earlier points sit there
  let total = 0;
  for (const [x, y] of coordinates) {
    // The distance splits as a + (k - a) between the two XORs.
    for (let a = 0; a <= k; a++) {
      total += seen.get((x ^ a) * SHIFT + (y ^ (k - a))) ?? 0;
    }
    const key = x * SHIFT + y;
    seen.set(key, (seen.get(key) ?? 0) + 1);
  }
  return total;
}
