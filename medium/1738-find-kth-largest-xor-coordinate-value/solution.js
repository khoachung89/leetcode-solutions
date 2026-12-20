/**
 * @param {number[][]} matrix
 * @param {number} k
 * @return {number}
 */
var kthLargestValue = function (matrix, k) {
  const m = matrix.length, n = matrix[0].length;
  // pre[i+1][j+1] = XOR of the rectangle from (0, 0) to (i, j)
  const pre = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  const values = [];
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      pre[i + 1][j + 1] = pre[i][j + 1] ^ pre[i + 1][j] ^ pre[i][j] ^ matrix[i][j];
      values.push(pre[i + 1][j + 1]);
    }
  }
  values.sort((x, y) => y - x);
  return values[k - 1];
};

module.exports = { kthLargestValue };
