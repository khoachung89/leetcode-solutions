export function beautifulNumbers(l: number, r: number): number {
  return count(r) - count(l - 1);
}

// how many x in [1, n] have digit product divisible by digit sum
function count(n: number): number {
  if (n <= 0) return 0;
  const digits = String(n).split("").map(Number);
  const size = digits.length;
  const memo = new Map<number, number>();

  // the number has started and every digit from pos on is free (0..9)
  const free = (pos: number, total: number, prod: number): number => {
    if (pos === size) return prod % total === 0 ? 1 : 0;
    const key = (prod * 100 + total) * 16 + pos;
    const hit = memo.get(key);
    if (hit !== undefined) return hit;
    let res = 0;
    for (let d = 0; d <= 9; d++) res += free(pos + 1, total + d, prod * d);
    memo.set(key, res);
    return res;
  };

  const go = (pos: number, total: number, prod: number, tight: boolean, started: boolean): number => {
    if (pos === size) return started && prod % total === 0 ? 1 : 0;
    if (started && !tight) return free(pos, total, prod);
    const limit = tight ? digits[pos] : 9;
    let res = 0;
    for (let d = 0; d <= limit; d++) {
      const nt = tight && d === limit;
      if (!started && d === 0) res += go(pos + 1, 0, 1, nt, false); // still a leading zero
      else res += go(pos + 1, total + d, prod * d, nt, true);
    }
    return res;
  };

  return go(0, 0, 1, true, false);
}
