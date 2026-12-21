/**
 * @param {number[][]} grid
 * @param {number} limit
 * @return {number}
 */
var maxConsistentColumns = function (grid, limit) {
  const m = grid.length;
  const n = grid[0].length;
  const fits = (a, b) => {
    for (let r = 0; r < m; r++) if (Math.abs(grid[r][a] - grid[r][b]) > limit) return false;
    return true;
  };
  // best[j] = most columns kept when column j is the last kept one.
  const best = new Array(n).fill(1);
  for (let j = 0; j < n; j++) {
    for (let i = 0; i < j; i++) {
      if (best[i] + 1 > best[j] && fits(i, j)) best[j] = best[i] + 1;
    }
  }
  return Math.max(...best);
};

module.exports = { maxConsistentColumns };
