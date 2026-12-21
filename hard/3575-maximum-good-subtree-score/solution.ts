const MOD = 1000000007n;
const FULL = 1023; // one bit per decimal digit

export function goodSubtreeSum(vals: number[], par: number[]): number {
  const n = vals.length;
  const children: number[][] = Array.from({ length: n }, () => []);
  for (let i = 1; i < n; i++) children[par[i]].push(i);
  const order = [0]; // BFS order: every parent comes before its children
  for (let h = 0; h < order.length; h++) order.push(...children[order[h]]);

  const digitMask = (v: number): number => {
    let mask = 0;
    while (v > 0) {
      const bit = 1 << (v % 10);
      if (mask & bit) return -1; // a digit repeats inside the number itself
      mask |= bit;
      v = Math.floor(v / 10);
    }
    return mask;
  };
  const reachable = (a: number[]): number => a.reduce((s, x) => s + (x >= 0 ? 1 : 0), 0);
  const merge = (a: number[], b: number[]): number[] => {
    // best[m] = largest sum whose digits are exactly m (-1 = impossible)
    if (reachable(a) > reachable(b)) [a, b] = [b, a];
    const res = b.slice();
    for (let m1 = 0; m1 <= FULL; m1++) {
      if (a[m1] < 0) continue;
      const comp = FULL ^ m1;
      for (let s = comp; ; s = (s - 1) & comp) {
        // every s that shares no digit with m1
        if (b[s] >= 0 && a[m1] + b[s] > res[m1 | s]) res[m1 | s] = a[m1] + b[s];
        if (s === 0) break;
      }
    }
    return res;
  };

  const dp: (number[] | null)[] = new Array(n).fill(null);
  let total = 0n; // sums can pass 2^53
  for (let h = n - 1; h >= 0; h--) {
    const u = order[h];
    let cur: number[] = new Array(FULL + 1).fill(-1);
    cur[0] = 0;
    const m = digitMask(vals[u]);
    if (m > 0) cur[m] = vals[u];
    for (const v of children[u]) {
      cur = merge(cur, dp[v]!);
      dp[v] = null;
    }
    dp[u] = cur;
    total += BigInt(Math.max(...cur));
  }
  return Number(total % MOD);
}
