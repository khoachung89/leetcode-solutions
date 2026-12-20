/**
 * @param {number[][]} grid
 * @param {number[]} pricing
 * @param {number[]} start
 * @param {number} k
 * @return {number[][]}
 */
var highestRankedKItems = function (grid, pricing, start, k) {
  const rows = grid.length, cols = grid[0].length;
  const [low, high] = pricing;
  const seen = Array.from({ length: rows }, () => new Array(cols).fill(false));
  seen[start[0]][start[1]] = true;
  let level = [[start[0], start[1]]];
  const result = [];
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  // BFS one distance at a time: the whole level ties on distance, so it
  // only has to be sorted by (price, row, column).
  while (level.length > 0 && result.length < k) {
    const items = level
      .filter(([r, c]) => grid[r][c] !== 1 && grid[r][c] >= low && grid[r][c] <= high)
      .sort((a, b) => grid[a[0]][a[1]] - grid[b[0]][b[1]] || a[0] - b[0] || a[1] - b[1]);
    for (const [r, c] of items) {
      if (result.length === k) break;
      result.push([r, c]);
    }
    const next = [];
    for (const [r, c] of level) {
      for (const [dr, dc] of dirs) {
        const nr = r + dr, nc = c + dc;
        if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && !seen[nr][nc] && grid[nr][nc] !== 0) {
          seen[nr][nc] = true;
          next.push([nr, nc]);
        }
      }
    }
    level = next;
  }
  return result;
};

module.exports = { highestRankedKItems };
