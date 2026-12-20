/**
 * @param {number[][]} grid
 * @return {number[][]}
 */
var onesMinusZeros = function (grid) {
  const m = grid.length;
  const n = grid[0].length;
  const rowOnes = new Array(m).fill(0);
  const colOnes = new Array(n).fill(0);
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      rowOnes[i] += grid[i][j];
      colOnes[j] += grid[i][j];
    }
  }
  // onesRow + onesCol - (n - onesRow) - (m - onesCol)
  return rowOnes.map((r) => colOnes.map((c) => 2 * r + 2 * c - m - n));
};

module.exports = { onesMinusZeros };
