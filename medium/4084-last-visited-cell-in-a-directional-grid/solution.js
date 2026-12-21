/**
 * @param {character[][]} grid
 * @return {number[]}
 */
function lastVisitedCell(grid) {
  const m = grid.length;
  const n = grid[0].length;
  const moves = { L: [0, -1], R: [0, 1], U: [-1, 0], D: [1, 0] };
  const seen = new Uint8Array(m * n);
  let r = 0;
  let c = 0;
  seen[0] = 1;
  for (;;) {
    const [dr, dc] = moves[grid[r][c]];
    const nr = r + dr;
    const nc = c + dc;
    if (nr < 0 || nr >= m || nc < 0 || nc >= n || seen[nr * n + nc]) return [r, c];
    seen[nr * n + nc] = 1;
    r = nr;
    c = nc;
  }
}

module.exports = { lastVisitedCell };
