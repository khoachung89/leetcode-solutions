/**
 * @param {number[][]} grid
 * @return {number}
 */
var swimInWater = function (grid) {
  // The elevations are a permutation of 0..n*n-1. Flood the cells in order of
  // elevation and join each with its already-flooded neighbours (union-find).
  // The first time the corners share a component is the answer.
  const n = grid.length;
  const cells = n * n;
  const pos = new Array(cells); // elevation -> flattened cell index
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) pos[grid[r][c]] = r * n + c;
  const parent = Array.from({ length: cells }, (_, i) => i);
  const find = (x) => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]]; // path halving
      x = parent[x];
    }
    return x;
  };
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  for (let t = 0; t < cells; t++) {
    const idx = pos[t];
    const r = Math.floor(idx / n);
    const c = idx % n;
    for (const [dr, dc] of dirs) {
      const nr = r + dr;
      const nc = c + dc;
      if (nr >= 0 && nr < n && nc >= 0 && nc < n && grid[nr][nc] <= t) {
        parent[find(nr * n + nc)] = find(idx);
      }
    }
    if (find(0) === find(cells - 1)) return t;
  }
  return cells - 1;
};

module.exports = { swimInWater };
