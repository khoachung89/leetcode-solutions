function gcd(a: number, b: number): number {
  while (b) [a, b] = [b, a % b];
  return a;
}

export function countPairs(nums: number[], k: number): number {
  const freq = new Map<number, number>();
  for (const x of nums) {
    const g = gcd(x, k);
    freq.set(g, (freq.get(g) ?? 0) + 1);
  }
  const keys = [...freq.keys()];
  let total = 0;
  for (let a = 0; a < keys.length; a++) {
    const ga = keys[a];
    for (let b = a; b < keys.length; b++) {
      const gb = keys[b];
      if ((ga * gb) % k === 0) {
        const ca = freq.get(ga)!;
        total += a === b ? (ca * (ca - 1)) / 2 : ca * freq.get(gb)!;
      }
    }
  }
  return total;
}
