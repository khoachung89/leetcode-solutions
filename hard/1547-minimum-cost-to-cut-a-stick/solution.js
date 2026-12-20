/**
 * @param {number} n
 * @param {number[]} cuts
 * @return {number}
 */
var minCost = function (n, cuts) {
  const pts = [0, ...[...cuts].sort((a, b) => a - b), n];
  const m = pts.length;
  // dp[i][j] = cheapest way to make every cut strictly between pts[i] and pts[j]
  const dp = Array.from({ length: m }, () => new Array(m).fill(0));
  for (let gap = 2; gap < m; gap++) {
    for (let i = 0; i + gap < m; i++) {
      const j = i + gap;
      let best = Infinity;
      for (let k = i + 1; k < j; k++) best = Math.min(best, dp[i][k] + dp[k][j]);
      dp[i][j] = best + pts[j] - pts[i];
    }
  }
  return dp[0][m - 1];
};

module.exports = { minCost };
