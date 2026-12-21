/**
 * @param {number[][]} grid
 * @param {number} health
 * @return {boolean}
 */
var findSafeWalk = function (grid, health) {
  // 0-1 BFS: entering a cell costs grid value (0 or 1); find the cheapest path cost
  const m = grid.length;
  const n = grid[0].length;
  const dist = Array.from({ length: m }, () => new Array(n).fill(Infinity));
  dist[0][0] = grid[0][0];
  // deque as a ring buffer large enough for every push (each cell can be pushed up to 4 times)
  const cap = 4 * m * n + 4;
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
  pushBack(0);
  const dirs = [1, 0, -1, 0, 1];
  while (size > 0) {
    const cell = buf[head];
    head = (head + 1) % cap;
    size--;
    const r = Math.floor(cell / n);
    const c = cell % n;
    for (let k = 0; k < 4; k++) {
      const nr = r + dirs[k];
      const nc = c + dirs[k + 1];
      if (nr < 0 || nr >= m || nc < 0 || nc >= n) continue;
      const nd = dist[r][c] + grid[nr][nc];
      if (nd < dist[nr][nc]) {
        dist[nr][nc] = nd;
        if (grid[nr][nc] === 0) pushFront(nr * n + nc);
        else pushBack(nr * n + nc);
      }
    }
  }
  // health must stay at least 1 after losing one point per unsafe cell
  return dist[m - 1][n - 1] < health;
};

module.exports = { findSafeWalk };
