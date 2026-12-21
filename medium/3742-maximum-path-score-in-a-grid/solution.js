/**
 * @param {number[][]} grid
 * @param {number} k
 * @return {number}
 */
var maxPathScore = function (grid, k) {
  const m = grid.length;
  const n = grid[0].length;
  // a path visits m + n - 1 cells, so a larger budget changes nothing
  k = Math.min(k, m + n - 1);
  const K = k + 1;
  // dp[j * K + c]: best score reaching (row, j) with total cost exactly c, -1 if impossible
  let dp = new Int32Array(n * K).fill(-1);
  for (let i = 0; i < m; i++) {
    const next = new Int32Array(n * K).fill(-1);
    for (let j = 0; j < n; j++) {
      const v = grid[i][j];
      const c = v ? 1 : 0;
      if (i === 0 && j === 0) {
        if (c <= k) next[c] = v;
        continue;
      }
      for (let t = c; t <= k; t++) {
        let b = -1;
        if (i > 0 && dp[j * K + t - c] > b) b = dp[j * K + t - c];
        if (j > 0 && next[(j - 1) * K + t - c] > b) b = next[(j - 1) * K + t - c];
        if (b >= 0) next[j * K + t] = b + v;
      }
    }
    dp = next;
  }
  let best = -1;
  for (let t = 0; t <= k; t++) best = Math.max(best, dp[(n - 1) * K + t]);
  return best;
};

module.exports = { maxPathScore };
