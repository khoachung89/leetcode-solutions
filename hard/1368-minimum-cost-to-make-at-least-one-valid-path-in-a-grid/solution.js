/**
 * @param {number[][]} grid
 * @return {number}
 */
var minCost = function (grid) {
  const m = grid.length, n = grid[0].length;
  // Sign k (1..4) points along DIRS[k - 1]: right, left, down, up.
  const DIRS = [[0, 1], [0, -1], [1, 0], [-1, 0]];
  const dist = new Array(m * n).fill(Infinity);
  dist[0] = 0;
  // Deque as a ring buffer: each cell enters at most a few times.
  const cap = 4 * m * n + 4;
  const buf = new Int32Array(cap);
  let head = 0, size = 0;
  const pushFront = (x) => { head = (head - 1 + cap) % cap; buf[head] = x; size++; };
  const pushBack = (x) => { buf[(head + size) % cap] = x; size++; };
  pushBack(0);
  // 0-1 BFS: following the sign costs 0 (push front), changing it costs 1 (push back).
  while (size > 0) {
    const cell = buf[head];
    head = (head + 1) % cap;
    size--;
    const r = Math.floor(cell / n), c = cell % n, d = dist[cell];
    if (cell === m * n - 1) return d;
    for (let k = 0; k < 4; k++) {
      const nr = r + DIRS[k][0], nc = c + DIRS[k][1];
      if (nr < 0 || nr >= m || nc < 0 || nc >= n) continue;
      const w = grid[r][c] === k + 1 ? 0 : 1;
      const next = nr * n + nc;
      if (d + w < dist[next]) {
        dist[next] = d + w;
        if (w === 0) pushFront(next);
        else pushBack(next);
      }
    }
  }
  return dist[m * n - 1];
};

module.exports = { minCost };
