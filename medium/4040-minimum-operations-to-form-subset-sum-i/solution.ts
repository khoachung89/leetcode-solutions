export function minOperations(nums: number[], sum: number): number {
  const INF = 1e9;
  let dp: number[] = new Array(sum + 1).fill(INF); // dp[s] = fewest operations for a chosen subset summing to s
  dp[0] = 0;
  for (const x of nums) {
    // doubling then halving collapses to pure doubling or pure halving
    const options = new Map<number, number>();
    for (let v = x, c = 0; v <= sum; v *= 2, c++) options.set(v, c);
    for (let v = x >> 1, c = 1; v > 0; v >>= 1, c++) {
      if (v <= sum && !options.has(v)) options.set(v, c);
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
