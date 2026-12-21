/**
 * @param {number[][]} grid
 * @return {number}
 */
var maximumSafenessFactor = function (grid) {
  const n = grid.length;
  if (grid[0][0] || grid[n - 1][n - 1]) return 0;
  const total = n * n;
  // 1. Multi-source BFS: distance from every cell to the nearest thief.
  const dist = new Int32Array(total).fill(-1);
  const queue = new Int32Array(total);
  let head = 0;
  let tail = 0;
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (grid[r][c]) {
        dist[r * n + c] = 0;
        queue[tail++] = r * n + c;
      }
    }
  }
  const dr = [1, -1, 0, 0];
  const dc = [0, 0, 1, -1];
  while (head < tail) {
    const cell = queue[head++];
    const r = Math.floor(cell / n);
    const c = cell % n;
    for (let k = 0; k < 4; k++) {
      const nr = r + dr[k];
      const nc = c + dc[k];
      if (nr >= 0 && nr < n && nc >= 0 && nc < n && dist[nr * n + nc] < 0) {
        dist[nr * n + nc] = dist[cell] + 1;
        queue[tail++] = nr * n + nc;
      }
    }
  }
  // 2. Bucket cells by distance.
  const buckets = Array.from({ length: 2 * n }, () => []);
  for (let cell = 0; cell < total; cell++) buckets[dist[cell]].push(cell);
  // 3. Open cells from the safest down; stop once start and end are connected.
  const parent = new Int32Array(total);
  for (let i = 0; i < total; i++) parent[i] = i;
  const opened = new Uint8Array(total);
  const find = (a) => {
    while (parent[a] !== a) {
      parent[a] = parent[parent[a]];
      a = parent[a];
    }
    return a;
  };
  for (let d = 2 * n - 1; d >= 0; d--) {
    for (const cell of buckets[d]) {
      opened[cell] = 1;
      const r = Math.floor(cell / n);
      const c = cell % n;
      for (let k = 0; k < 4; k++) {
        const nr = r + dr[k];
        const nc = c + dc[k];
        if (nr >= 0 && nr < n && nc >= 0 && nc < n && opened[nr * n + nc]) {
          parent[find(cell)] = find(nr * n + nc);
        }
      }
    }
    if (opened[0] && opened[total - 1] && find(0) === find(total - 1)) return d;
  }
  return 0;
};

module.exports = { maximumSafenessFactor };
