/**
 * @param {number[][]} grid
 * @return {number}
 */
var minimumObstacles = function (grid) {
  const m = grid.length;
  const n = grid[0].length;
  const total = m * n;
  const dist = new Int32Array(total).fill(0x7fffffff);
  // deque over cell ids in a ring buffer; a cell can be queued more than once, so size it 2 * total
  const cap = 2 * total + 1;
  const buf = new Int32Array(cap);
  let head = 0;
  let size = 0;
  const pushFront = (v) => {
    head = (head - 1 + cap) % cap;
    buf[head] = v;
    size++;
  };
  const pushBack = (v) => {
    buf[(head + size) % cap] = v;
    size++;
  };
  dist[0] = 0;
  pushBack(0);
  const dr = [1, -1, 0, 0];
  const dc = [0, 0, 1, -1];
  while (size > 0) {
    const cell = buf[head];
    head = (head + 1) % cap;
    size--;
    if (cell === total - 1) return dist[cell];
    const r = Math.floor(cell / n);
    const c = cell % n;
    const d = dist[cell];
    for (let k = 0; k < 4; k++) {
      const nr = r + dr[k];
      const nc = c + dc[k];
      if (nr < 0 || nr >= m || nc < 0 || nc >= n) continue;
      const w = grid[nr][nc]; // entering an obstacle costs 1, an empty cell 0
      const next = nr * n + nc;
      if (d + w < dist[next]) {
        dist[next] = d + w;
        if (w === 0) pushFront(next);
        else pushBack(next);
      }
    }
  }
  return dist[total - 1];
};

module.exports = { minimumObstacles };
