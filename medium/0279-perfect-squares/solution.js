/**
 * @param {number} n
 * @return {number}
 */
var numSquares = function (n) {
  // dp[i] = fewest perfect squares that add up to i (complete knapsack)
  const dp = new Array(n + 1).fill(n); // n ones always work, so n is a safe upper bound
  dp[0] = 0;
  for (let i = 1; i <= n; i++) {
    for (let j = 1; j * j <= i; j++) {
      dp[i] = Math.min(dp[i], dp[i - j * j] + 1);
    }
  }
  return dp[n];
};

module.exports = { numSquares };
