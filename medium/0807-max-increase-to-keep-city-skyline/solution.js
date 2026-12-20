/**
 * @param {number[][]} grid
 * @return {number}
 */
var maxIncreaseKeepingSkyline = function (grid) {
  const n = grid.length, m = grid[0].length;
  const rowMax = grid.map((row) => Math.max(...row));
  const colMax = new Array(m).fill(0);
  for (const row of grid) for (let c = 0; c < m; c++) colMax[c] = Math.max(colMax[c], row[c]);
  let total = 0;
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < m; c++) {
      total += Math.min(rowMax[r], colMax[c]) - grid[r][c]; // tallest height both views allow
    }
  }
  return total;
};

module.exports = { maxIncreaseKeepingSkyline };
