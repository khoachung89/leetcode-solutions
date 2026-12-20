/**
 * @param {number[][]} grid
 * @param {number} row
 * @param {number} col
 * @param {number} color
 * @return {number[][]}
 */
var colorBorder = function (grid, row, col, color) {
  const m = grid.length, n = grid[0].length;
  const original = grid[row][col];
  const seen = Array.from({ length: m }, () => new Array(n).fill(false));
  seen[row][col] = true;
  const stack = [[row, col]];
  const border = [];
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  while (stack.length) {
    const [r, c] = stack.pop();
    let onBorder = false;
    for (const [dr, dc] of dirs) {
      const nr = r + dr, nc = c + dc;
      if (nr < 0 || nr >= m || nc < 0 || nc >= n || grid[nr][nc] !== original) {
        onBorder = true; // edge of the grid or a cell of another color
      } else if (!seen[nr][nc]) {
        seen[nr][nc] = true;
        stack.push([nr, nc]);
      }
    }
    if (onBorder) border.push([r, c]);
  }
  // Paint only after the search, so new colors do not confuse the neighbor checks.
  for (const [r, c] of border) grid[r][c] = color;
  return grid;
};

module.exports = { colorBorder };
