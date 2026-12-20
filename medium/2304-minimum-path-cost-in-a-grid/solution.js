/**
 * @param {number[][]} grid
 * @param {number[][]} moveCost
 * @return {number}
 */
var minPathCost = function (grid, moveCost) {
  const n = grid[0].length;
  let dp = grid[0].slice(); // dp[j]: cheapest path ending at column j of the current row
  for (let i = 1; i < grid.length; i++) {
    const nxt = new Array(n);
    for (let j = 0; j < n; j++) {
      let best = Infinity;
      for (let p = 0; p < n; p++) best = Math.min(best, dp[p] + moveCost[grid[i - 1][p]][j]);
      nxt[j] = best + grid[i][j];
    }
    dp = nxt;
  }
  return Math.min(...dp);
};

module.exports = { minPathCost };
