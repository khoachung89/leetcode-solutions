/**
 * @param {number[][]} grid
 * @return {number}
 */
var closedIsland = function (grid) {
  const m = grid.length;
  const n = grid[0].length;
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];

  // Turn the whole land region containing (r, c) into water.
  const sink = (r, c) => {
    const stack = [[r, c]];
    grid[r][c] = 1;
    while (stack.length > 0) {
      const [i, j] = stack.pop();
      for (const [di, dj] of dirs) {
        const x = i + di;
        const y = j + dj;
        if (x >= 0 && x < m && y >= 0 && y < n && grid[x][y] === 0) {
          grid[x][y] = 1;
          stack.push([x, y]);
        }
      }
    }
  };

  // 1. Islands touching the border are not closed: remove them first.
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      if ((i === 0 || i === m - 1 || j === 0 || j === n - 1) && grid[i][j] === 0) sink(i, j);
    }
  }
  // 2. Every land region left is closed.
  let count = 0;
  for (let i = 1; i < m - 1; i++) {
    for (let j = 1; j < n - 1; j++) {
      if (grid[i][j] === 0) {
        count++;
        sink(i, j);
      }
    }
  }
  return count;
};

module.exports = { closedIsland };
