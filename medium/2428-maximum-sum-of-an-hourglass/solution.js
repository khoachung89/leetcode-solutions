/**
 * @param {number[][]} grid
 * @return {number}
 */
var maxSum = function (grid) {
  const m = grid.length, n = grid[0].length;
  let best = 0;
  for (let i = 0; i + 2 < m; i++) {
    const top = grid[i], mid = grid[i + 1], bot = grid[i + 2];
    for (let j = 0; j + 2 < n; j++) {
      const s = top[j] + top[j + 1] + top[j + 2] + mid[j + 1] + bot[j] + bot[j + 1] + bot[j + 2];
      if (s > best) best = s;
    }
  }
  return best;
};

module.exports = { maxSum };
