/**
 * @param {character[][]} grid
 * @return {boolean}
 */
var containsCycle = function (grid) {
  const rows = grid.length;
  const cols = grid[0].length;
  const parent = Array.from({ length: rows * cols }, (_, i) => i);
  const find = (x) => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]]; // path halving
      x = parent[x];
    }
    return x;
  };
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const cell = r * cols + c;
      // Only look right and down, so every edge is seen once.
      for (const [nr, nc] of [[r, c + 1], [r + 1, c]]) {
        if (nr < rows && nc < cols && grid[nr][nc] === grid[r][c]) {
          const a = find(cell);
          const b = find(nr * cols + nc);
          if (a === b) return true; // this edge closes a loop
          parent[a] = b;
        }
      }
    }
  }
  return false;
};

module.exports = { containsCycle };
