/**
 * @param {number[]} values
 * @return {number}
 */
var minScoreTriangulation = function (values) {
  const n = values.length;
  // dp[i][j]: cheapest triangulation of the sub-polygon with vertices i..j.
  const dp = Array.from({ length: n }, () => new Array(n).fill(0));
  for (let len = 2; len < n; len++) {
    for (let i = 0; i + len < n; i++) {
      const j = i + len;
      let best = Infinity;
      for (let k = i + 1; k < j; k++) {
        // k: third vertex of the triangle on edge (i, j)
        const cost = dp[i][k] + dp[k][j] + values[i] * values[k] * values[j];
        if (cost < best) best = cost;
      }
      dp[i][j] = best;
    }
  }
  return dp[0][n - 1];
};

module.exports = { minScoreTriangulation };
