/**
 * @param {number[][]} matrix
 * @return {number[]}
 */
var findDegrees = function (matrix) {
  return matrix.map((row) => row.reduce((sum, x) => sum + x, 0));
};

module.exports = { findDegrees };
