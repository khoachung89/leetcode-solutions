/**
 * @param {number[][]} mat
 * @return {number}
 */
var maxArea = function (mat) {
  const m = mat.length, n = mat[0].length;
  const big = Math.max(m, n) + 1, size = Math.min(m, n);
  // For each side s: extreme rows / columns of the bottom-right corners of all-ones
  // squares whose largest side is exactly s.
  const minR = new Array(size + 2).fill(big), maxR = new Array(size + 2).fill(-1);
  const minC = new Array(size + 2).fill(big), maxC = new Array(size + 2).fill(-1);
  let prev = new Int32Array(n + 1);
  for (let i = 0; i < m; i++) {
    const cur = new Int32Array(n + 1);
    for (let j = 0; j < n; j++) {
      if (mat[i][j] !== 1) continue;
      const s = 1 + Math.min(prev[j], prev[j + 1], cur[j]);
      cur[j + 1] = s;
      if (i < minR[s]) minR[s] = i;
      if (i > maxR[s]) maxR[s] = i;
      if (j < minC[s]) minC[s] = j;
      if (j > maxC[s]) maxC[s] = j;
    }
    prev = cur;
  }
  // A corner that fits side s fits every smaller side, so take suffix extremes. Two side-k
  // squares can be disjoint exactly when two corners are at least k apart in rows or columns.
  let loR = big, hiR = -1, loC = big, hiC = -1;
  for (let k = size; k >= 1; k--) {
    loR = Math.min(loR, minR[k]);
    hiR = Math.max(hiR, maxR[k]);
    loC = Math.min(loC, minC[k]);
    hiC = Math.max(hiC, maxC[k]);
    if (hiR >= 0 && (hiR - loR >= k || hiC - loC >= k)) return k * k;
  }
  return 0;
};

module.exports = { maxArea };
