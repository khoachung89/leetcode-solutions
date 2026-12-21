/**
 * @param {number[][]} grid
 * @param {number[]} target
 * @return {number}
 */
var minStepsToTarget = function (grid, target) {
  const m = grid.length, n = grid[0].length;
  // [bit, dr, dc]: 1 up, 2 right, 4 down, 8 left
  const moves = [[1, -1, 0], [2, 0, 1], [4, 1, 0], [8, 0, -1]];
  const dist = new Int32Array(m * n).fill(-1);
  const queue = new Int32Array(m * n);
  let head = 0, tail = 0;
  for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
      for (const [bit, dr, dc] of moves) {
        const nr = r + dr, nc = c + dc;
        // An open side that points outside the grid is an entrance.
        if ((grid[r][c] & bit) && (nr < 0 || nr >= m || nc < 0 || nc >= n)) {
          dist[r * n + c] = 1;
          queue[tail++] = r * n + c;
          break;
        }
      }
    }
  }
  while (head < tail) {
    const cell = queue[head++];
    const r = Math.floor(cell / n), c = cell % n;
    for (const [bit, dr, dc] of moves) {
      const nr = r + dr, nc = c + dc;
      if ((grid[r][c] & bit) && nr >= 0 && nr < m && nc >= 0 && nc < n && dist[nr * n + nc] === -1) {
        dist[nr * n + nc] = dist[cell] + 1;
        queue[tail++] = nr * n + nc;
      }
    }
  }
  return dist[target[0] * n + target[1]];
};

module.exports = { minStepsToTarget };
