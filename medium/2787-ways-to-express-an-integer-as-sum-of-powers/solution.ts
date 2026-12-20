export function numberOfWays(n: number, x: number): number {
  const MOD = 1000000007;
  // dp[s] = number of sets of distinct bases used so far whose powers sum to s
  const dp = new Array<number>(n + 1).fill(0);
  dp[0] = 1;
  for (let b = 1; b ** x <= n; b++) {
    const p = b ** x;
    for (let s = n; s >= p; s--) {
      // descending: each base at most once
      dp[s] = (dp[s] + dp[s - p]) % MOD;
    }
  }
  return dp[n];
}
