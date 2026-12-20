export function minimumTotalDistance(robot: number[], factory: number[][]): number {
  const r = [...robot].sort((a, b) => a - b);
  const f = [...factory].sort((a, b) => a[0] - b[0]);
  const n = r.length;
  // dp[i]: cheapest way to repair the first i robots with the factories seen so far.
  let dp: number[] = new Array(n + 1).fill(Infinity);
  dp[0] = 0;
  for (const [pos, limit] of f) {
    const next = dp.slice(); // this factory repairs nobody
    for (let i = 1; i <= n; i++) {
      let cost = 0;
      // This factory takes robots i-k .. i-1 (the last k of the first i).
      for (let k = 1; k <= Math.min(limit, i); k++) {
        cost += Math.abs(r[i - k] - pos);
        if (dp[i - k] + cost < next[i]) next[i] = dp[i - k] + cost;
      }
    }
    dp = next;
  }
  return dp[n];
}
