/**
 * @param {number[][]} matrix
 * @param {number} target
 * @return {boolean}
 */
var searchMatrix = function (matrix, target) {
  // Start at the top-right corner: left is smaller, down is larger.
  if (matrix.length === 0 || matrix[0].length === 0) return false;
  let row = 0;
  let col = matrix[0].length - 1;
  while (row < matrix.length && col >= 0) {
    const v = matrix[row][col];
    if (v === target) return true;
    if (v > target) col--; // whole column below is even larger: discard it
    else row++; // whole row to the left is even smaller: discard it
  }
  return false;
};

module.exports = { searchMatrix };
