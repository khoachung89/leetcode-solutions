const MOD1 = 1000000007, MOD2 = 998244353;
const BASE1 = 100003, BASE2 = 100019;

// (a * b) % mod without leaving the exact range of doubles (a, b < 2^30)
function mulMod(a: number, b: number, mod: number): number {
  return (((a * (b >>> 15)) % mod) * 32768 + a * (b & 32767)) % mod;
}

export function smallestUniqueSubarray(nums: number[]): number {
  const n = nums.length;
  const h1: number[] = new Array(n + 1).fill(0), h2: number[] = new Array(n + 1).fill(0);
  const p1: number[] = new Array(n + 1).fill(1), p2: number[] = new Array(n + 1).fill(1);
  for (let i = 0; i < n; i++) {
    h1[i + 1] = (mulMod(h1[i], BASE1, MOD1) + nums[i]) % MOD1;
    h2[i + 1] = (mulMod(h2[i], BASE2, MOD2) + nums[i]) % MOD2;
    p1[i + 1] = mulMod(p1[i], BASE1, MOD1);
    p2[i + 1] = mulMod(p2[i], BASE2, MOD2);
  }
  const hasUnique = (len: number): boolean => {
    const counts = new Map<string, number>();
    for (let i = 0; i + len <= n; i++) {
      const a = (h1[i + len] - mulMod(h1[i], p1[len], MOD1) + MOD1) % MOD1;
      const b = (h2[i + len] - mulMod(h2[i], p2[len], MOD2) + MOD2) % MOD2;
      const key = a + ":" + b;
      counts.set(key, (counts.get(key) ?? 0) + 1);
    }
    for (const v of counts.values()) if (v === 1) return true;
    return false;
  };
  // a unique window stays unique when extended, so the answer is monotone
  let lo = 1, hi = n;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (hasUnique(mid)) hi = mid;
    else lo = mid + 1;
  }
  return lo;
}
