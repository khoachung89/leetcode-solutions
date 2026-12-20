/**
 * @param {character[][]} grid
 * @return {number}
 */
var numIslands = function (grid) {
  const m = grid.length;
  const n = grid[0].length;
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  let islands = 0;
  for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
      if (grid[r][c] !== "1") continue;
      islands++; // a land cell not yet sunk starts a new island
      // Sink the whole island so its cells are not counted again.
      grid[r][c] = "0";
      const stack = [[r, c]];
      while (stack.length > 0) {
        const [i, j] = stack.pop();
        for (const [di, dj] of dirs) {
          const x = i + di;
          const y = j + dj;
          if (x >= 0 && x < m && y >= 0 && y < n && grid[x][y] === "1") {
            grid[x][y] = "0";
            stack.push([x, y]);
          }
        }
      }
    }
  }
  return islands;
};

module.exports = { numIslands };
