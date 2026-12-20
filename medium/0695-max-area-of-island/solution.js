/**
 * @param {number[][]} grid
 * @return {number}
 */
var maxAreaOfIsland = function (grid) {
  const rows = grid.length;
  const cols = grid[0].length;
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  let best = 0;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] !== 1) continue;
      // Flood fill this island with an explicit stack, sinking cells as we go.
      grid[r][c] = 0;
      const stack = [[r, c]];
      let area = 0;
      while (stack.length) {
        const [x, y] = stack.pop();
        area++;
        for (const [dx, dy] of dirs) {
          const nx = x + dx;
          const ny = y + dy;
          if (nx >= 0 && nx < rows && ny >= 0 && ny < cols && grid[nx][ny] === 1) {
            grid[nx][ny] = 0; // mark when pushed, so no cell is counted twice
            stack.push([nx, ny]);
          }
        }
      }
      best = Math.max(best, area);
    }
  }
  return best;
};

module.exports = { maxAreaOfIsland };
