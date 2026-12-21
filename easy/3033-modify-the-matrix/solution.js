/**
 * @param {number[][]} matrix
 * @return {number[][]}
 */
var modifiedMatrix = function (matrix) {
  const m = matrix.length, n = matrix[0].length;
  for (let j = 0; j < n; j++) {
    let colMax = -Infinity;
    for (let i = 0; i < m; i++) colMax = Math.max(colMax, matrix[i][j]);
    for (let i = 0; i < m; i++) if (matrix[i][j] === -1) matrix[i][j] = colMax;
  }
  return matrix;
};

module.exports = { modifiedMatrix };
