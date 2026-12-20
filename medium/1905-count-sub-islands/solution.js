/**
 * @param {number[][]} grid1
 * @param {number[][]} grid2
 * @return {number}
 */
var countSubIslands = function (grid1, grid2) {
  const m = grid2.length, n = grid2[0].length;
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  let count = 0;
  for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
      if (grid2[r][c] !== 1) continue;
      // Flood the whole island of grid2 (iteratively), marking cells 0.
      let inside = true;
      grid2[r][c] = 0;
      const stack = [[r, c]];
      while (stack.length) {
        const [i, j] = stack.pop();
        if (grid1[i][j] === 0) inside = false; // keep flooding so the island is consumed
        for (const [di, dj] of dirs) {
          const x = i + di, y = j + dj;
          if (x >= 0 && x < m && y >= 0 && y < n && grid2[x][y] === 1) {
            grid2[x][y] = 0;
            stack.push([x, y]);
          }
        }
      }
      if (inside) count++;
    }
  }
  return count;
};

module.exports = { countSubIslands };
