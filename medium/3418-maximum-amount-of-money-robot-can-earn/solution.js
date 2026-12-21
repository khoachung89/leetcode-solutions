/**
 * @param {number[][]} coins
 * @return {number}
 */
var maximumAmount = function (coins) {
  const m = coins.length, n = coins[0].length;
  const NEG = -1e9; // unreachable; far below any real amount
  // dp[j][k]: best amount on reaching column j of the current row having neutralised k robbers
  const dp = Array.from({ length: n }, () => [NEG, NEG, NEG]);
  const none = [NEG, NEG, NEG];
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      const v = coins[i][j];
      let prev;
      if (i === 0 && j === 0) prev = [0, NEG, NEG]; // start before the first cell with nothing used
      else {
        const up = i > 0 ? dp[j] : none;
        const left = j > 0 ? dp[j - 1] : none;
        prev = [0, 1, 2].map((k) => Math.max(up[k], left[k]));
      }
      const cur = prev.map((p) => p + v); // pay or collect the cell
      if (v < 0) {
        for (let k = 1; k < 3; k++) cur[k] = Math.max(cur[k], prev[k - 1]); // neutralise this robber
      }
      dp[j] = cur;
    }
  }
  return Math.max(...dp[n - 1]);
};

module.exports = { maximumAmount };
