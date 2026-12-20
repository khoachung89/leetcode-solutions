/**
 * @param {string[]} grid
 * @return {number}
 */
var regionsBySlashes = function (grid) {
  // Split each cell into 4 triangles: 0 top, 1 right, 2 bottom, 3 left.
  const n = grid.length;
  const parent = Array.from({ length: 4 * n * n }, (_, i) => i);
  let regions = 4 * n * n;

  const find = (a) => {
    while (parent[a] !== a) {
      parent[a] = parent[parent[a]];
      a = parent[a];
    }
    return a;
  };
  const union = (a, b) => {
    const ra = find(a);
    const rb = find(b);
    if (ra !== rb) {
      parent[ra] = rb;
      regions--;
    }
  };

  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      const base = 4 * (r * n + c);
      const ch = grid[r][c];
      if (ch === " ") {
        union(base, base + 1);
        union(base + 1, base + 2);
        union(base + 2, base + 3);
      } else if (ch === "/") {
        union(base, base + 3); // top joins left
        union(base + 1, base + 2); // right joins bottom
      } else {
        union(base, base + 1); // top joins right
        union(base + 2, base + 3); // bottom joins left
      }
      if (c + 1 < n) union(base + 1, base + 4 + 3); // right meets next cell's left
      if (r + 1 < n) union(base + 2, base + 4 * n); // bottom meets lower cell's top
    }
  }
  return regions;
};

module.exports = { regionsBySlashes };
