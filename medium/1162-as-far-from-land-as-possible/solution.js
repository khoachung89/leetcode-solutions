/**
 * @param {number[][]} grid
 * @return {number}
 */
var maxDistance = function (grid) {
  const n = grid.length;
  const dist = Array.from({ length: n }, () => new Array(n).fill(-1));
  // Multi-source BFS: every land cell starts at distance 0.
  const queue = [];
  for (let r = 0; r < n; r++)
    for (let c = 0; c < n; c++)
      if (grid[r][c] === 1) {
        dist[r][c] = 0;
        queue.push([r, c]);
      }
  if (queue.length === 0 || queue.length === n * n) return -1; // no land, or no water
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  let best = 0;
  for (let head = 0; head < queue.length; head++) {
    const [r, c] = queue[head];
    for (const [dr, dc] of dirs) {
      const nr = r + dr, nc = c + dc;
      if (nr >= 0 && nr < n && nc >= 0 && nc < n && dist[nr][nc] === -1) {
        dist[nr][nc] = dist[r][c] + 1;
        best = dist[nr][nc]; // BFS reaches cells in non-decreasing distance
        queue.push([nr, nc]);
      }
    }
  }
  return best;
};

module.exports = { maxDistance };
