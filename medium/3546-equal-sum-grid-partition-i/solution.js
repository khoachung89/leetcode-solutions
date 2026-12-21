/**
 * @param {number[][]} grid
 * @return {boolean}
 */
var canPartitionGrid = function (grid) {
  const m = grid.length, n = grid[0].length;
  const rowSum = new Array(m).fill(0), colSum = new Array(n).fill(0);
  let total = 0;
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      rowSum[i] += grid[i][j];
      colSum[j] += grid[i][j];
      total += grid[i][j];
    }
  }
  if (total % 2 !== 0) return false;
  const half = total / 2;
  let acc = 0;
  for (let i = 0; i < m - 1; i++) { // horizontal cut below row i
    acc += rowSum[i];
    if (acc === half) return true;
  }
  acc = 0;
  for (let j = 0; j < n - 1; j++) { // vertical cut right of column j
    acc += colSum[j];
    if (acc === half) return true;
  }
  return false;
};

module.exports = { canPartitionGrid };
