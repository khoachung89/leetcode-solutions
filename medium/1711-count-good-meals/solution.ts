export function countPairs(deliciousness: number[]): number {
  const MOD = 1_000_000_007;
  const seen = new Map<number, number>();
  let pairs = 0;
  for (const x of deliciousness) {
    // Pair x with every earlier item that completes it to a power of two (at most 2^21).
    for (let p = 0; p <= 21; p++) {
      const c = seen.get((1 << p) - x);
      if (c !== undefined) pairs += c;
    }
    seen.set(x, (seen.get(x) ?? 0) + 1);
  }
  return pairs % MOD;
}
