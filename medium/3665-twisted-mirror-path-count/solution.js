/**
 * @param {number[][]} grid
 * @return {number}
 */
var uniquePaths = function (grid) {
  const MOD = 1000000007;
  const m = grid.length, n = grid[0].length;
  // right[i][j] / down[i][j]: ways to enter (i, j) moving right / down
  const right = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  const down = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  right[0][0] = 1;
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      const r = right[i][j], d = down[i][j];
      if (r === 0 && d === 0) continue;
      if (grid[i][j] === 0) {
        const t = (r + d) % MOD;
        right[i][j + 1] = (right[i][j + 1] + t) % MOD;
        down[i + 1][j] = (down[i + 1][j] + t) % MOD;
      } else {
        // a mirror turns right-moving into down-moving and vice versa
        down[i + 1][j] = (down[i + 1][j] + r) % MOD;
        right[i][j + 1] = (right[i][j + 1] + d) % MOD;
      }
    }
  }
  return (right[m - 1][n - 1] + down[m - 1][n - 1]) % MOD;
};

module.exports = { uniquePaths };
