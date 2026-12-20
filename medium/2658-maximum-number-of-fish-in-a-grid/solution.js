/**
 * @param {number[][]} grid
 * @return {number}
 */
var findMaxFish = function (grid) {
  const m = grid.length, n = grid[0].length;
  const seen = Array.from({ length: m }, () => new Array(n).fill(false));
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  let best = 0;
  for (let sr = 0; sr < m; sr++) {
    for (let sc = 0; sc < n; sc++) {
      if (grid[sr][sc] === 0 || seen[sr][sc]) continue;
      seen[sr][sc] = true;
      const stack = [[sr, sc]];
      let total = 0;
      while (stack.length) {
        const [r, c] = stack.pop();
        total += grid[r][c];
        for (const [dr, dc] of dirs) {
          const nr = r + dr, nc = c + dc;
          if (nr >= 0 && nr < m && nc >= 0 && nc < n && grid[nr][nc] > 0 && !seen[nr][nc]) {
            seen[nr][nc] = true;
            stack.push([nr, nc]);
          }
        }
      }
      best = Math.max(best, total);
    }
  }
  return best;
};

module.exports = { findMaxFish };
