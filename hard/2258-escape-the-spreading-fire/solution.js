const INF = 1e9;

/**
 * @param {number[][]} grid
 * @return {number}
 */
var maximumMinutes = function (grid) {
  const m = grid.length;
  const n = grid[0].length;

  // Earliest minute each grass cell is reached; walls are never entered.
  const bfs = (sources) => {
    const dist = Array.from({ length: m }, () => new Array(n).fill(INF));
    const queue = [];
    for (const [r, c] of sources) {
      dist[r][c] = 0;
      queue.push([r, c]);
    }
    for (let head = 0; head < queue.length; head++) {
      const [r, c] = queue[head];
      for (const [nr, nc] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {
        if (nr >= 0 && nr < m && nc >= 0 && nc < n && grid[nr][nc] === 0 && dist[nr][nc] === INF) {
          dist[nr][nc] = dist[r][c] + 1;
          queue.push([nr, nc]);
        }
      }
    }
    return dist;
  };

  const fireSources = [];
  for (let r = 0; r < m; r++) for (let c = 0; c < n; c++) if (grid[r][c] === 1) fireSources.push([r, c]);
  const fire = bfs(fireSources);
  const me = bfs([[0, 0]]);
  const er = m - 1;
  const ec = n - 1;
  if (me[er][ec] === INF) return -1;
  if (fire[er][ec] === INF) return INF;
  const slack = fire[er][ec] - me[er][ec];
  if (slack < 0) return -1;
  // Arriving together with the fire is allowed only on the safehouse itself.
  for (const [r, c] of [[er - 1, ec], [er, ec - 1]]) {
    if (me[r][c] !== INF && fire[r][c] - me[r][c] > slack) return slack;
  }
  return slack - 1;
};

module.exports = { maximumMinutes };
