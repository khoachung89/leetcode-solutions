/**
 * @param {number[][]} mat
 * @return {number[]}
 */
var findDiagonalOrder = function (mat) {
  const m = mat.length;
  const n = mat[0].length;
  const result = [];
  for (let d = 0; d < m + n - 1; d++) {
    // cells on diagonal d have r + c == d
    if (d % 2 === 0) {
      // even diagonals go up: row decreasing
      for (let r = Math.min(d, m - 1); r >= 0 && d - r < n; r--) result.push(mat[r][d - r]);
    } else {
      // odd diagonals go down: row increasing
      for (let c = Math.min(d, n - 1); c >= 0 && d - c < m; c--) result.push(mat[d - c][c]);
    }
  }
  return result;
};

module.exports = { findDiagonalOrder };
