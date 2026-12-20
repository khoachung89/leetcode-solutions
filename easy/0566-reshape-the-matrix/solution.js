/**
 * @param {number[][]} mat
 * @param {number} r
 * @param {number} c
 * @return {number[][]}
 */
var matrixReshape = function (mat, r, c) {
  const m = mat.length;
  const n = mat[0].length;
  if (m * n !== r * c) return mat; // impossible: return the original matrix
  const result = Array.from({ length: r }, () => new Array(c).fill(0));
  // Element number k in row-major order sits at (k / n, k % n) before and (k / c, k % c) after.
  for (let k = 0; k < m * n; k++) {
    result[Math.floor(k / c)][k % c] = mat[Math.floor(k / n)][k % n];
  }
  return result;
};

module.exports = { matrixReshape };
