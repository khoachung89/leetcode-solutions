/**
 * @param {number[][]} grid
 * @return {number}
 */
var largestIsland = function (grid) {
  const n = grid.length;
  const label = Array.from({ length: n }, () => new Array(n).fill(0)); // island id per land cell
  const sizes = [0]; // sizes[id] = number of cells of that island (ids start at 1)
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];

  // 1) Label every island with an iterative flood fill and record its size.
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (grid[r][c] !== 1 || label[r][c] !== 0) continue;
      const island = sizes.length;
      label[r][c] = island;
      const stack = [[r, c]];
      let size = 0;
      while (stack.length) {
        const [x, y] = stack.pop();
        size++;
        for (const [dx, dy] of dirs) {
          const nx = x + dx, ny = y + dy;
          if (nx >= 0 && nx < n && ny >= 0 && ny < n && grid[nx][ny] === 1 && label[nx][ny] === 0) {
            label[nx][ny] = island;
            stack.push([nx, ny]);
          }
        }
      }
      sizes.push(size);
    }
  }

  // 2) Try flipping each water cell: 1 + sizes of the distinct islands around it.
  let best = Math.max(...sizes); // no flip helps if there is no water (all land)
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (grid[r][c] !== 0) continue;
      const seen = new Set();
      for (const [dx, dy] of dirs) {
        const nx = r + dx, ny = c + dy;
        if (nx >= 0 && nx < n && ny >= 0 && ny < n && label[nx][ny]) seen.add(label[nx][ny]);
      }
      let area = 1;
      for (const id of seen) area += sizes[id];
      best = Math.max(best, area);
    }
  }
  return best;
};

module.exports = { largestIsland };
