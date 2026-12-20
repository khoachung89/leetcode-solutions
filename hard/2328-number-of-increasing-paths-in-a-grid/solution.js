/**
 * @param {number[][]} grid
 * @return {number}
 */
var countPaths = function (grid) {
  const MOD = 1_000_000_007;
  const m = grid.length, n = grid[0].length;
  const paths = new Array(m * n).fill(1); // paths ending at each cell (index r * n + c)
  const order = Array.from({ length: m * n }, (_, i) => i);
  order.sort((a, b) => grid[Math.floor(a / n)][a % n] - grid[Math.floor(b / n)][b % n]);
  const dr = [1, -1, 0, 0], dc = [0, 0, 1, -1];
  let total = 0;
  for (const id of order) {
    const r = Math.floor(id / n), c = id % n, v = grid[r][c];
    for (let k = 0; k < 4; k++) {
      const nr = r + dr[k], nc = c + dc[k];
      if (nr >= 0 && nr < m && nc >= 0 && nc < n && grid[nr][nc] < v) {
        paths[id] = (paths[id] + paths[nr * n + nc]) % MOD;
      }
    }
    total = (total + paths[id]) % MOD;
  }
  return total;
};

module.exports = { countPaths };
