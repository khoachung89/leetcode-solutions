export function countGoodStrings(low: number, high: number, zero: number, one: number): number {
  const MOD = 1_000_000_007;
  // dp[L]: number of strings of length exactly L. The last block is either
  // `zero` zeros or `one` ones, so dp[L] = dp[L - zero] + dp[L - one].
  const dp: number[] = new Array(high + 1).fill(0);
  dp[0] = 1;
  let total = 0;
  for (let len = 1; len <= high; len++) {
    let ways = 0;
    if (len >= zero) ways += dp[len - zero];
    if (len >= one) ways += dp[len - one];
    dp[len] = ways % MOD;
    if (len >= low) total = (total + dp[len]) % MOD;
  }
  return total;
}
