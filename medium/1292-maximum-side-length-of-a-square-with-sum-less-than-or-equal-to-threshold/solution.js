/**
 * @param {number[][]} mat
 * @param {number} threshold
 * @return {number}
 */
var maxSideLength = function (mat, threshold) {
  const m = mat.length, n = mat[0].length;
  // pre[i][j] = sum of mat[0..i-1][0..j-1]
  const pre = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  let best = 0;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      pre[i][j] = mat[i - 1][j - 1] + pre[i - 1][j] + pre[i][j - 1] - pre[i - 1][j - 1];
      // Only try to beat the current best by one.
      const k = best + 1;
      if (i >= k && j >= k) {
        const s = pre[i][j] - pre[i - k][j] - pre[i][j - k] + pre[i - k][j - k];
        if (s <= threshold) best = k;
      }
    }
  }
  return best;
};

module.exports = { maxSideLength };
