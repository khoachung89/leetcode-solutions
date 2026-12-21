/**
 * @param {number} n
 * @param {number[][]} grid
 * @param {number[]} rowShift
 * @param {number[]} colShift
 * @return {number[][]}
 */
var cyclicShift = function (n, grid, rowShift, colShift) {
  // Left shift of row i by k: the new cell (i, j) holds the old cell (i, (j + k) % n).
  const rows = grid.map((row, i) => row.map((_, j) => row[(j + rowShift[i]) % n]));
  // Upward shift of column j by k: the new cell (i, j) holds the old cell ((i + k) % n, j).
  return rows.map((row, i) => row.map((_, j) => rows[(i + colShift[j]) % n][j]));
};

module.exports = { cyclicShift };
