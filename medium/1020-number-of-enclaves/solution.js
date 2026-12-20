/**
 * @param {number[][]} grid
 * @return {number}
 */
var numEnclaves = function (grid) {
  const m = grid.length, n = grid[0].length;
  const seen = Array.from({ length: m }, () => new Array(n).fill(false));
  const stack = [];
  // Start from every land cell on the border: those can walk off the grid.
  for (let r = 0; r < m; r++)
    for (let c = 0; c < n; c++)
      if ((r === 0 || r === m - 1 || c === 0 || c === n - 1) && grid[r][c] === 1) {
        seen[r][c] = true;
        stack.push([r, c]);
      }
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  while (stack.length) {
    const [r, c] = stack.pop();
    for (const [dr, dc] of dirs) {
      const nr = r + dr, nc = c + dc;
      if (nr >= 0 && nr < m && nc >= 0 && nc < n && grid[nr][nc] === 1 && !seen[nr][nc]) {
        seen[nr][nc] = true;
        stack.push([nr, nc]);
      }
    }
  }
  // Land that no border cell reached is trapped.
  let count = 0;
  for (let r = 0; r < m; r++) for (let c = 0; c < n; c++) if (grid[r][c] === 1 && !seen[r][c]) count++;
  return count;
};

module.exports = { numEnclaves };
