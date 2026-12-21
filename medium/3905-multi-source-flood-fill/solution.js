/**
 * @param {number} n
 * @param {number} m
 * @param {number[][]} sources
 * @return {number[][]}
 */
var colorGrid = function (n, m, sources) {
  const grid = new Int32Array(n * m);
  const queue = new Int32Array(n * m);
  let head = 0;
  let tail = 0;
  // Seeds in decreasing colour: inside every BFS level the cells then stay
  // ordered by decreasing colour, so the first colour to reach a cell is the largest.
  const sorted = sources.slice().sort((a, b) => b[2] - a[2]);
  for (const [r, c, color] of sorted) {
    grid[r * m + c] = color;
    queue[tail++] = r * m + c;
  }
  const dr = [1, -1, 0, 0];
  const dc = [0, 0, 1, -1];
  while (head < tail) {
    const cell = queue[head++];
    const r = Math.floor(cell / m);
    const c = cell % m;
    for (let d = 0; d < 4; d++) {
      const nr = r + dr[d];
      const nc = c + dc[d];
      if (nr >= 0 && nr < n && nc >= 0 && nc < m && grid[nr * m + nc] === 0) {
        grid[nr * m + nc] = grid[cell];
        queue[tail++] = nr * m + nc;
      }
    }
  }
  const result = [];
  for (let r = 0; r < n; r++) result.push(Array.from(grid.subarray(r * m, r * m + m)));
  return result;
};

module.exports = { colorGrid };
