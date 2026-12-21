/**
 * @param {number[][]} grid
 * @param {number} k
 * @return {number[][]}
 */
var minAbsDiff = function (grid, k) {
  const m = grid.length, n = grid[0].length;
  const ans = [];
  for (let i = 0; i + k <= m; i++) {
    const row = [];
    for (let j = 0; j + k <= n; j++) {
      const vals = [];
      for (let r = i; r < i + k; r++) for (let c = j; c < j + k; c++) vals.push(grid[r][c]);
      vals.sort((a, b) => a - b);
      let best = Infinity;
      for (let t = 0; t + 1 < vals.length; t++)
        if (vals[t + 1] !== vals[t]) best = Math.min(best, vals[t + 1] - vals[t]);
      row.push(best === Infinity ? 0 : best);
    }
    ans.push(row);
  }
  return ans;
};

module.exports = { minAbsDiff };
