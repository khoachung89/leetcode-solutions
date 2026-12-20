/**
 * @param {number} steps
 * @param {number} arrLen
 * @return {number}
 */
var numWays = function (steps, arrLen) {
  const MOD = 1_000_000_007;
  // A pointer that walks right more than steps / 2 cannot come back to 0 in time.
  const width = Math.min(arrLen, Math.floor(steps / 2) + 1);
  let dp = new Array(width).fill(0); // dp[i] = ways to be at index i
  dp[0] = 1;
  for (let s = 0; s < steps; s++) {
    const nxt = new Array(width).fill(0);
    for (let i = 0; i < width; i++) {
      // At most 3 * MOD, well inside a double's exact integer range.
      let ways = dp[i];
      if (i > 0) ways += dp[i - 1];
      if (i + 1 < width) ways += dp[i + 1];
      nxt[i] = ways % MOD;
    }
    dp = nxt;
  }
  return dp[0];
};

module.exports = { numWays };
