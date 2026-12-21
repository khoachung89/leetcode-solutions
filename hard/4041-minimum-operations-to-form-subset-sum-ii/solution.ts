export function minOperations(nums: number[], sum: number): number {
  const INF = 1e9;
  let dp: number[] = new Array(sum + 1).fill(INF); // dp[s] = fewest operations for a chosen subset summing to s
  dp[0] = 0;
  for (const x of nums) {
    // any sequence is worth (x >> d) << m for some d halvings and m doublings
    const options = new Map<number, number>();
    for (let base = x, d = 0; base > 0; base >>= 1, d++) {
      for (let v = base, m = 0; v <= sum; v *= 2, m++) {
        const old = options.get(v);
        if (old === undefined || old > d + m) options.set(v, d + m);
      }
    }
    const next = dp.slice();
    for (const [v, c] of options) {
      for (let s = sum; s >= v; s--) {
        const cand = dp[s - v] + c;
        if (cand < next[s]) next[s] = cand;
      }
    }
    dp = next;
  }
  return dp[sum] >= INF ? -1 : dp[sum];
}
