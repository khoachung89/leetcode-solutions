/**
 * @param {number[][]} grid
 * @return {number}
 */
var minimumVisitedCells = function (grid) {
  const m = grid.length;
  const n = grid[0].length;
  // rowNext[i][j]: smallest column >= j in row i not yet reached (n = none).
  // colNext[j][i]: smallest row >= i in column j not yet reached (m = none).
  const rowNext = Array.from({ length: m }, () => Int32Array.from({ length: n + 1 }, (_, k) => k));
  const colNext = Array.from({ length: n }, () => Int32Array.from({ length: m + 1 }, (_, k) => k));
  const find = (parent, x) => {
    let root = x;
    while (parent[root] !== root) root = parent[root];
    while (parent[x] !== root) {
      const next = parent[x];
      parent[x] = root;
      x = next;
    }
    return root;
  };
  const dist = new Int32Array(m * n);
  const reach = (i, j, d) => {
    rowNext[i][j] = j + 1;
    colNext[j][i] = i + 1;
    dist[i * n + j] = d;
    queue.push(i * n + j);
  };
  const queue = [];
  reach(0, 0, 1);
  for (let head = 0; head < queue.length; head++) {
    const i = Math.floor(queue[head] / n);
    const j = queue[head] % n;
    const d = dist[queue[head]];
    if (i === m - 1 && j === n - 1) return d;
    const g = grid[i][j];
    const rowLimit = Math.min(j + g, n - 1);
    for (let k = find(rowNext[i], j + 1); k <= rowLimit; k = find(rowNext[i], k + 1)) reach(i, k, d + 1);
    const colLimit = Math.min(i + g, m - 1);
    for (let k = find(colNext[j], i + 1); k <= colLimit; k = find(colNext[j], k + 1)) reach(k, j, d + 1);
  }
  return -1;
};

module.exports = { minimumVisitedCells };
