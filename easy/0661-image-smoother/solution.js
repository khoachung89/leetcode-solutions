/**
 * @param {number[][]} img
 * @return {number[][]}
 */
var imageSmoother = function (img) {
  const m = img.length;
  const n = img[0].length;
  const result = Array.from({ length: m }, () => new Array(n).fill(0));
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      let total = 0;
      let count = 0;
      // Average over the up-to-3x3 block of cells that exist around (i, j).
      for (let r = Math.max(0, i - 1); r < Math.min(m, i + 2); r++) {
        for (let c = Math.max(0, j - 1); c < Math.min(n, j + 2); c++) {
          total += img[r][c];
          count++;
        }
      }
      result[i][j] = Math.floor(total / count);
    }
  }
  return result;
};

module.exports = { imageSmoother };
