/**
 * @param {number[][]} grid
 * @param {number} k
 * @return {number}
 */
var countIslands = function (grid, k) {
  const m = grid.length, n = grid[0].length;
  const seen = new Uint8Array(m * n);
  const dr = [1, -1, 0, 0], dc = [0, 0, 1, -1];
  let count = 0;
  for (let sr = 0; sr < m; sr++) {
    for (let sc = 0; sc < n; sc++) {
      if (grid[sr][sc] === 0 || seen[sr * n + sc]) continue;
      // iterative DFS over one island, summing modulo k
      seen[sr * n + sc] = 1;
      const stack = [sr * n + sc];
      let total = 0;
      while (stack.length) {
        const cell = stack.pop();
        const r = Math.floor(cell / n), c = cell % n;
        total = (total + grid[r][c]) % k;
        for (let d = 0; d < 4; d++) {
          const nr = r + dr[d], nc = c + dc[d];
          if (nr >= 0 && nr < m && nc >= 0 && nc < n && grid[nr][nc] > 0 && !seen[nr * n + nc]) {
            seen[nr * n + nc] = 1;
            stack.push(nr * n + nc);
          }
        }
      }
      if (total === 0) count++;
    }
  }
  return count;
};

module.exports = { countIslands };
