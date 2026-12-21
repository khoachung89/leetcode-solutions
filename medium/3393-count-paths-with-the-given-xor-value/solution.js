/**
 * @param {number[][]} grid
 * @param {number} k
 * @return {number}
 */
var countPathsWithXorValue = function (grid, k) {
  const MOD = 1_000_000_007;
  const m = grid.length, n = grid[0].length;
  // dp[j][x] = number of paths reaching (row, j) whose XOR is x
  const dp = Array.from({ length: n }, () => new Array(16).fill(0));
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      const v = grid[i][j];
      const ways = new Array(16).fill(0);
      if (i === 0 && j === 0) {
        ways[v] = 1;
      } else {
        for (let x = 0; x < 16; x++) {
          let total = 0;
          if (i > 0) total += dp[j][x];
          if (j > 0) total += dp[j - 1][x];
          if (total) ways[x ^ v] = (ways[x ^ v] + total) % MOD;
        }
      }
      dp[j] = ways;
    }
  }
  return dp[n - 1][k];
};

module.exports = { countPathsWithXorValue };
