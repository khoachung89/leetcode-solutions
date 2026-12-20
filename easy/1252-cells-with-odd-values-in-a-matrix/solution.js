/**
 * @param {number} m
 * @param {number} n
 * @param {number[][]} indices
 * @return {number}
 */
var oddCells = function (m, n, indices) {
  const rowOdd = new Array(m).fill(false);
  const colOdd = new Array(n).fill(false);
  for (const [r, c] of indices) {
    rowOdd[r] = !rowOdd[r];
    colOdd[c] = !colOdd[c];
  }
  const oddRows = rowOdd.filter(Boolean).length;
  const oddCols = colOdd.filter(Boolean).length;
  // A cell is odd when exactly one of its row and column was hit an odd number of times.
  return oddRows * (n - oddCols) + oddCols * (m - oddRows);
};

module.exports = { oddCells };
