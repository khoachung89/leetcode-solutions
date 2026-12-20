/**
 * @param {number} n
 * @param {number[][]} mines
 * @return {number}
 */
var orderOfLargestPlusSign = function (n, mines) {
  // dp[r][c] ends as the shortest of the four arms of ones through (r, c).
  const dp = Array.from({ length: n }, () => new Array(n).fill(n));
  for (const [r, c] of mines) dp[r][c] = 0;
  for (let i = 0; i < n; i++) {
    let left = 0, right = 0, up = 0, down = 0;
    for (let j = 0; j < n; j++) {
      const k = n - 1 - j;
      left = dp[i][j] ? left + 1 : 0;
      dp[i][j] = Math.min(dp[i][j], left);
      right = dp[i][k] ? right + 1 : 0;
      dp[i][k] = Math.min(dp[i][k], right);
      up = dp[j][i] ? up + 1 : 0;
      dp[j][i] = Math.min(dp[j][i], up);
      down = dp[k][i] ? down + 1 : 0;
      dp[k][i] = Math.min(dp[k][i], down);
    }
  }
  let best = 0;
  for (const row of dp) for (const v of row) best = Math.max(best, v);
  return best;
};

module.exports = { orderOfLargestPlusSign };
