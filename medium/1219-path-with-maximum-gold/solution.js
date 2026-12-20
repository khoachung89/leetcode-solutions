/**
 * @param {number[][]} grid
 * @return {number}
 */
var getMaximumGold = function (grid) {
  const m = grid.length, n = grid[0].length;
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];

  const dfs = (r, c) => {
    const gold = grid[r][c];
    grid[r][c] = 0; // mark as visited on the current path
    let best = 0;
    for (const [dr, dc] of dirs) {
      const nr = r + dr, nc = c + dc;
      if (nr >= 0 && nr < m && nc >= 0 && nc < n && grid[nr][nc] > 0) {
        best = Math.max(best, dfs(nr, nc));
      }
    }
    grid[r][c] = gold; // undo: the cell is free again for other paths
    return gold + best;
  };

  let best = 0;
  for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
      if (grid[r][c] > 0) best = Math.max(best, dfs(r, c));
    }
  }
  return best;
};

module.exports = { getMaximumGold };
