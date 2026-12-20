/**
 * @param {number} m
 * @param {number} n
 * @param {number} maxMove
 * @param {number} startRow
 * @param {number} startColumn
 * @return {number}
 */
var findPaths = function (m, n, maxMove, startRow, startColumn) {
  const MOD = 1_000_000_007;
  const DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  // cur[r][c] = number of ways to stand on (r, c) after the moves made so far.
  let cur = Array.from({ length: m }, () => new Array(n).fill(0));
  cur[startRow][startColumn] = 1;
  let out = 0;
  for (let step = 0; step < maxMove; step++) {
    const nxt = Array.from({ length: m }, () => new Array(n).fill(0));
    for (let r = 0; r < m; r++) {
      for (let c = 0; c < n; c++) {
        const ways = cur[r][c];
        if (ways === 0) continue;
        for (const [dr, dc] of DIRS) {
          const nr = r + dr, nc = c + dc;
          if (nr >= 0 && nr < m && nc >= 0 && nc < n) nxt[nr][nc] = (nxt[nr][nc] + ways) % MOD;
          else out = (out + ways) % MOD; // this move leaves the grid
        }
      }
    }
    cur = nxt;
  }
  return out;
};

module.exports = { findPaths };
