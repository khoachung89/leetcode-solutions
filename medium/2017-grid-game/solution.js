/**
 * @param {number[][]} grid
 * @return {number}
 */
var gridGame = function (grid) {
  let topRest = grid[0].reduce((a, b) => a + b, 0); // top row right of the turn column
  let bottomRest = 0; // bottom row left of the turn column
  let best = Infinity;
  for (let c = 0; c < grid[0].length; c++) {
    topRest -= grid[0][c];
    // the second robot takes the better of the two leftover strips
    best = Math.min(best, Math.max(topRest, bottomRest));
    bottomRest += grid[1][c];
  }
  return best;
};

module.exports = { gridGame };
