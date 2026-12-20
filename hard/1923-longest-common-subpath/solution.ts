// Two moduli below 2^26 so that a product of residues and the combined key both stay below 2^53.
const M1 = 67108859, M2 = 67108837;
const B1 = 100003, B2 = 100019;

function powMod(b: number, e: number, m: number): number {
  let r = 1;
  for (let i = 0; i < e; i++) r = (r * b) % m;
  return r;
}

function windowKeys(path: number[], length: number, keep: Set<number> | null): Set<number> {
  const p1 = powMod(B1, length, M1), p2 = powMod(B2, length, M2);
  let h1 = 0, h2 = 0;
  const keys = new Set<number>();
  for (let i = 0; i < path.length; i++) {
    h1 = (h1 * B1 + path[i]) % M1;
    h2 = (h2 * B2 + path[i]) % M2;
    if (i >= length) {
      h1 = (h1 - ((path[i - length] * p1) % M1) + M1) % M1;
      h2 = (h2 - ((path[i - length] * p2) % M2) + M2) % M2;
    }
    if (i >= length - 1) {
      const key = h1 * M2 + h2;
      if (keep === null || keep.has(key)) keys.add(key);
    }
  }
  return keys;
}

export function longestCommonSubpath(n: number, paths: number[][]): number {
  const sorted = [...paths].sort((a, b) => a.length - b.length);
  const common = (length: number): boolean => {
    let keys = windowKeys(sorted[0], length, null);
    for (let i = 1; i < sorted.length; i++) {
      keys = windowKeys(sorted[i], length, keys);
      if (keys.size === 0) return false;
    }
    return true;
  };
  let lo = 0, hi = sorted[0].length;
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if (common(mid)) lo = mid;
    else hi = mid - 1;
  }
  return lo;
}
