/**
 * @param {number[][]} grid
 * @return {number}
 */
var uniquePathsIII = function (grid) {
  const rows = grid.length;
  const cols = grid[0].length;
  let todo = 0; // cells the path must step on: empty cells plus the end
  let sr = 0;
  let sc = 0;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] !== -1) todo++;
      if (grid[r][c] === 1) {
        sr = r;
        sc = c;
      }
    }
  }
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];

  // left = cells still to visit, counting (r, c) itself.
  const dfs = (r, c, left) => {
    if (grid[r][c] === 2) return left === 1 ? 1 : 0;
    const saved = grid[r][c];
    grid[r][c] = -1; // mark visited
    let count = 0;
    for (const [dr, dc] of dirs) {
      const nr = r + dr;
      const nc = c + dc;
      if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc] !== -1) {
        count += dfs(nr, nc, left - 1);
      }
    }
    grid[r][c] = saved; // undo
    return count;
  };

  return dfs(sr, sc, todo);
};

module.exports = { uniquePathsIII };
