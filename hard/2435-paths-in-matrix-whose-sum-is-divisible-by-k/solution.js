/**
 * @param {number[][]} grid
 * @param {number} k
 * @return {number}
 */
var numberOfPaths = function (grid, k) {
  const MOD = 1000000007;
  const m = grid.length, n = grid[0].length;
  // dp[j * k + r] = paths reaching (current row, j) whose sum % k == r.
  let dp = new Int32Array(n * k);
  for (let i = 0; i < m; i++) {
    const next = new Int32Array(n * k);
    for (let j = 0; j < n; j++) {
      const v = grid[i][j] % k;
      const base = j * k;
      if (i === 0 && j === 0) {
        next[v] = 1;
        continue;
      }
      for (let r = 0; r < k; r++) {
        let ways = 0;
        if (i > 0) ways += dp[base + r];
        if (j > 0) ways += next[base - k + r];
        if (ways) {
          const nr = (r + v) % k;
          next[base + nr] = (next[base + nr] + ways) % MOD;
        }
      }
    }
    dp = next;
  }
  return dp[(n - 1) * k];
};

module.exports = { numberOfPaths };
