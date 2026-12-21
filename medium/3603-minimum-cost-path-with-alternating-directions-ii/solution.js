/**
 * @param {number} m
 * @param {number} n
 * @param {number[][]} waitCost
 * @return {number}
 */
var minCost = function (m, n, waitCost) {
  // Moves and waits alternate, so every cell on the path except the first
  // and the last costs its entry price plus one wait.
  const dp = new Array(n).fill(Infinity); // dp[j] = cheapest cost to stand on (i, j), wait included
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      if (i === 0 && j === 0) {
        dp[0] = 1;
        continue;
      }
      let best = dp[j];
      if (j > 0 && dp[j - 1] < best) best = dp[j - 1];
      let cell = (i + 1) * (j + 1);
      if (!(i === m - 1 && j === n - 1)) cell += waitCost[i][j];
      dp[j] = best + cell;
    }
  }
  return dp[n - 1];
};

module.exports = { minCost };
