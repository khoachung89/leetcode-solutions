/**
 * @param {number[][]} grid
 * @return {number}
 */
var maxScore = function (grid) {
  const m = grid.length, n = grid[0].length;
  const low = Array.from({ length: m }, () => new Array(n).fill(Infinity)); // min over (0,0)..(i,j)
  let best = -Infinity;
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      const before = Math.min(i ? low[i - 1][j] : Infinity, j ? low[i][j - 1] : Infinity);
      if (before !== Infinity) best = Math.max(best, grid[i][j] - before);
      low[i][j] = Math.min(before, grid[i][j]);
    }
  }
  return best;
};

module.exports = { maxScore };
