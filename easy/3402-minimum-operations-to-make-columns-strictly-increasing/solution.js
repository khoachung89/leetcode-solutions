/**
 * @param {number[][]} grid
 * @return {number}
 */
var minimumOperations = function (grid) {
  let ops = 0;
  for (let c = 0; c < grid[0].length; c++) {
    let prev = grid[0][c];
    for (let r = 1; r < grid.length; r++) {
      const need = Math.max(grid[r][c], prev + 1); // smallest legal value for this cell
      ops += need - grid[r][c];
      prev = need;
    }
  }
  return ops;
};

module.exports = { minimumOperations };
