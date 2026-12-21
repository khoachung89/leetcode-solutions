/**
 * @param {number[][]} grid
 * @return {number}
 */
var minFlips = function (grid) {
  const m = grid.length, n = grid[0].length;
  let rowCost = 0;
  for (let i = 0; i < m; i++)
    for (let j = 0; j < n >> 1; j++) if (grid[i][j] !== grid[i][n - 1 - j]) rowCost++;
  let colCost = 0;
  for (let j = 0; j < n; j++)
    for (let i = 0; i < m >> 1; i++) if (grid[i][j] !== grid[m - 1 - i][j]) colCost++;
  return Math.min(rowCost, colCost);
};

module.exports = { minFlips };
