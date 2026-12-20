/**
 * @param {number} row
 * @param {number} col
 * @param {number[][]} cells
 * @return {number}
 */
var latestDayToCross = function (row, col, cells) {
  // replay the days backwards, turning water back into land, and union land cells;
  // two virtual nodes stand for the top row and the bottom row
  const n = row * col;
  const top = n;
  const bottom = n + 1;
  const parent = new Int32Array(n + 2);
  for (let i = 0; i < n + 2; i++) parent[i] = i;
  const find = (x) => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]];
      x = parent[x];
    }
    return x;
  };
  const union = (a, b) => {
    const ra = find(a);
    const rb = find(b);
    if (ra !== rb) parent[ra] = rb;
  };
  const land = new Uint8Array(n);
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  for (let day = cells.length - 1; day >= 0; day--) {
    const r = cells[day][0] - 1;
    const c = cells[day][1] - 1;
    const idx = r * col + c;
    land[idx] = 1;
    if (r === 0) union(idx, top);
    if (r === row - 1) union(idx, bottom);
    for (const [dr, dc] of dirs) {
      const nr = r + dr;
      const nc = c + dc;
      if (nr >= 0 && nr < row && nc >= 0 && nc < col && land[nr * col + nc]) {
        union(idx, nr * col + nc);
      }
    }
    if (find(top) === find(bottom)) return day;
  }
  return 0;
};

module.exports = { latestDayToCross };
