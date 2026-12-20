/**
 * @param {number[][]} grid
 * @return {number}
 */
var matrixScore = function (grid) {
  const m = grid.length, n = grid[0].length;
  // Column 0: flip every row that starts with 0, so all m rows start with 1.
  let total = m * 2 ** (n - 1);
  for (let j = 1; j < n; j++) {
    // A cell ends up 1 when it equals its row's first cell (the row is flipped otherwise).
    let ones = 0;
    for (let i = 0; i < m; i++) if (grid[i][j] === grid[i][0]) ones++;
    // Flip the column too if that gives more 1s.
    total += Math.max(ones, m - ones) * 2 ** (n - 1 - j);
  }
  return total;
};

module.exports = { matrixScore };
