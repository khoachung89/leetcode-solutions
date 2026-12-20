/**
 * @param {number[][]} grid
 * @return {number}
 */
var projectionArea = function (grid) {
  const n = grid.length;
  let total = 0;
  for (let i = 0; i < n; i++) {
    let rowMax = 0;
    let colMax = 0;
    for (let j = 0; j < n; j++) {
      if (grid[i][j] > 0) total++; // top view: every non-empty cell
      rowMax = Math.max(rowMax, grid[i][j]); // tallest tower in row i
      colMax = Math.max(colMax, grid[j][i]); // tallest tower in column i
    }
    total += rowMax + colMax;
  }
  return total;
};

module.exports = { projectionArea };
