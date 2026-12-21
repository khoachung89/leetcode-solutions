/**
 * @param {number[][]} grid
 * @param {number} k
 * @return {number}
 */
var minCost = function (grid, k) {
  const m = grid.length, n = grid[0].length;
  // cells by value, largest first
  const cells = [];
  for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) cells.push([grid[i][j], i, j]);
  cells.sort((a, b) => b[0] - a[0]);
  let dp = null;
  for (let t = 0; t <= k; t++) {
    // tele[i][j]: cheapest way to land on (i, j) by a teleport after round t - 1
    const tele = Array.from({ length: m }, () => new Array(n).fill(Infinity));
    if (dp !== null) {
      let best = Infinity;
      let idx = 0;
      while (idx < cells.length) {
        const v = cells[idx][0];
        let j2 = idx;
        while (j2 < cells.length && cells[j2][0] === v) {
          best = Math.min(best, dp[cells[j2][1]][cells[j2][2]]);
          j2++;
        }
        for (let p = idx; p < j2; p++) tele[cells[p][1]][cells[p][2]] = best;
        idx = j2;
      }
    }
    const cur = Array.from({ length: m }, () => new Array(n).fill(Infinity));
    for (let i = 0; i < m; i++) {
      for (let j = 0; j < n; j++) {
        let c;
        if (i === 0 && j === 0) c = 0;
        else {
          c = tele[i][j];
          if (i > 0) c = Math.min(c, cur[i - 1][j] + grid[i][j]);
          if (j > 0) c = Math.min(c, cur[i][j - 1] + grid[i][j]);
        }
        cur[i][j] = c;
      }
    }
    dp = cur;
  }
  return dp[m - 1][n - 1];
};

module.exports = { minCost };
