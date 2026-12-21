/**
 * @param {number[][]} matrix
 * @return {number}
 */
var countLocalMaximums = function (matrix) {
  const n = matrix.length, m = matrix[0].length;
  const byValue = new Map();
  for (let r = 0; r < n; r++)
    for (let c = 0; c < m; c++) {
      const x = matrix[r][c];
      if (x > 0) {
        if (!byValue.has(x)) byValue.set(x, []);
        byValue.get(x).push([r, c]);
      }
    }
  const W = m + 1;
  const pre = new Int32Array((n + 1) * W);
  let count = 0;
  for (const [x, cells] of byValue) {
    // pre[r][c]: number of cells greater than x in rows < r and cols < c
    for (let r = 0; r < n; r++) {
      let run = 0;
      for (let c = 0; c < m; c++) {
        if (matrix[r][c] > x) run++;
        pre[(r + 1) * W + c + 1] = pre[r * W + c + 1] + run;
      }
    }
    const bigger = (r1, r2, c1, c2) => {
      r1 = Math.max(r1, 0); c1 = Math.max(c1, 0);
      r2 = Math.min(r2, n - 1); c2 = Math.min(c2, m - 1);
      if (r1 > r2 || c1 > c2) return 0;
      return pre[(r2 + 1) * W + c2 + 1] - pre[r1 * W + c2 + 1] - pre[(r2 + 1) * W + c1] + pre[r1 * W + c1];
    };
    for (const [r, c] of cells) {
      // the square of radius x without its corners = two overlapping rectangles
      if (bigger(r - x, r + x, c - x + 1, c + x - 1) === 0 && bigger(r - x + 1, r + x - 1, c - x, c + x) === 0) count++;
    }
  }
  return count;
};

module.exports = { countLocalMaximums };
