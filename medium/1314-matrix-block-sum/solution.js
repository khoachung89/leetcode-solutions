/**
 * @param {number[][]} mat
 * @param {number} k
 * @return {number[][]}
 */
var matrixBlockSum = function (mat, k) {
  const m = mat.length, n = mat[0].length;
  // pre[i][j] = sum of mat[0..i-1][0..j-1]
  const pre = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 0; i < m; i++)
    for (let j = 0; j < n; j++)
      pre[i + 1][j + 1] = mat[i][j] + pre[i][j + 1] + pre[i + 1][j] - pre[i][j];
  const ans = Array.from({ length: m }, () => new Array(n).fill(0));
  for (let i = 0; i < m; i++) {
    const r1 = Math.max(0, i - k), r2 = Math.min(m, i + k + 1);
    for (let j = 0; j < n; j++) {
      const c1 = Math.max(0, j - k), c2 = Math.min(n, j + k + 1);
      ans[i][j] = pre[r2][c2] - pre[r1][c2] - pre[r2][c1] + pre[r1][c1];
    }
  }
  return ans;
};

module.exports = { matrixBlockSum };
