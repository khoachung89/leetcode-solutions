/**
 * @param {number[][]} grid
 * @return {number}
 */
var numberOfRightTriangles = function (grid) {
  const m = grid.length, n = grid[0].length;
  const rowOnes = new Array(m).fill(0), colOnes = new Array(n).fill(0);
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      rowOnes[i] += grid[i][j];
      colOnes[j] += grid[i][j];
    }
  }
  let total = 0;
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      // this cell is the right-angle corner: one other 1 in its row, one in its column
      if (grid[i][j] === 1) total += (rowOnes[i] - 1) * (colOnes[j] - 1);
    }
  }
  return total;
};

module.exports = { numberOfRightTriangles };
