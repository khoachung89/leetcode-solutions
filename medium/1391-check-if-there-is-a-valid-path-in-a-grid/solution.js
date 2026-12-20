// Directions: 0 left, 1 right, 2 up, 3 down. The opposite of d is d ^ 1.
const DR = [0, 0, -1, 1];
const DC = [-1, 1, 0, 0];
// OPEN[t] lists the sides a street of type t (1..6) connects.
const OPEN = [[], [0, 1], [2, 3], [0, 3], [1, 3], [0, 2], [1, 2]];

/**
 * @param {number[][]} grid
 * @return {boolean}
 */
var hasValidPath = function (grid) {
  const m = grid.length;
  const n = grid[0].length;
  const seen = Array.from({ length: m }, () => new Array(n).fill(false));
  seen[0][0] = true;
  const stack = [[0, 0]];
  while (stack.length) {
    const [r, c] = stack.pop();
    if (r === m - 1 && c === n - 1) return true;
    for (const d of OPEN[grid[r][c]]) {
      const nr = r + DR[d];
      const nc = c + DC[d];
      if (nr < 0 || nr >= m || nc < 0 || nc >= n || seen[nr][nc]) continue;
      if (!OPEN[grid[nr][nc]].includes(d ^ 1)) continue; // no way back
      seen[nr][nc] = true;
      stack.push([nr, nc]);
    }
  }
  return false;
};

module.exports = { hasValidPath };
