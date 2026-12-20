/**
 * @param {number[][]} grid
 * @param {number} k
 * @return {number}
 */
var shortestPath = function (grid, k) {
  const m = grid.length, n = grid[0].length;
  // With enough eliminations the plain Manhattan path is always possible.
  if (k >= m + n - 2) return m + n - 2;
  // best[r][c] = most eliminations left with which (r, c) has been reached so far.
  const best = Array.from({ length: m }, () => new Array(n).fill(-1));
  best[0][0] = k;
  let queue = [[0, 0, k]];
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  let steps = 0;
  while (queue.length) {
    const next = [];
    for (const [r, c, left] of queue) {
      if (r === m - 1 && c === n - 1) return steps;
      for (const [dr, dc] of dirs) {
        const nr = r + dr, nc = c + dc;
        if (nr < 0 || nr >= m || nc < 0 || nc >= n) continue;
        const nleft = left - grid[nr][nc];
        // Arriving later with no more eliminations left than before is useless.
        if (nleft > best[nr][nc]) {
          best[nr][nc] = nleft;
          next.push([nr, nc, nleft]);
        }
      }
    }
    queue = next;
    steps++;
  }
  return -1;
};

module.exports = { shortestPath };
