/**
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
var rearrangeSticks = function (n, k) {
  const MOD = 1000000007;
  // dp[j] = ways to arrange the first i sticks (i grows) with j visible
  const dp = new Array(k + 1).fill(0);
  dp[0] = 1;
  for (let i = 1; i <= n; i++) {
    // right to left so dp[j - 1] still holds the value for i - 1 sticks
    for (let j = Math.min(i, k); j >= 1; j--) {
      // (i - 1) * dp[j] < 1e3 * 1e9, safely below 2^53
      dp[j] = (dp[j - 1] + (i - 1) * dp[j]) % MOD;
    }
    dp[0] = 0;
  }
  return dp[k];
};

module.exports = { rearrangeSticks };
