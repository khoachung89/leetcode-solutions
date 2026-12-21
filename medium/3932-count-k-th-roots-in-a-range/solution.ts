export function countKthRoots(l: number, r: number, k: number): number {
  // x^k <= limit, stopping as soon as the product passes limit
  const powerAtMost = (x: number, limit: number): boolean => {
    let p = 1;
    for (let i = 0; i < k; i++) {
      p *= x;
      if (p > limit) return false;
    }
    return true;
  };
  // number of x >= 0 with x^k <= limit
  const atMost = (limit: number): number => {
    if (limit < 0) return 0;
    let lo = 0, hi = Math.max(limit, 1);
    while (lo < hi) {
      const mid = Math.floor((lo + hi + 1) / 2);
      if (powerAtMost(mid, limit)) lo = mid;
      else hi = mid - 1;
    }
    return lo + 1;
  };
  return atMost(r) - atMost(l - 1);
}
