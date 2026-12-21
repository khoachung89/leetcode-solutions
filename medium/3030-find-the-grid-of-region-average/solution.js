/**
 * @param {number[][]} image
 * @param {number} threshold
 * @return {number[][]}
 */
var resultGrid = function (image, threshold) {
  const m = image.length;
  const n = image[0].length;
  const total = Array.from({ length: m }, () => new Array(n).fill(0)); // sum of region averages
  const count = Array.from({ length: m }, () => new Array(n).fill(0)); // regions covering a cell
  for (let r = 0; r + 2 < m; r++) {
    for (let c = 0; c + 2 < n; c++) {
      let ok = true;
      let sum = 0;
      for (let i = r; i < r + 3; i++) {
        for (let j = c; j < c + 3; j++) {
          sum += image[i][j];
          if (i + 1 < r + 3 && Math.abs(image[i][j] - image[i + 1][j]) > threshold) ok = false;
          if (j + 1 < c + 3 && Math.abs(image[i][j] - image[i][j + 1]) > threshold) ok = false;
        }
      }
      if (!ok) continue;
      const avg = Math.floor(sum / 9);
      for (let i = r; i < r + 3; i++) {
        for (let j = c; j < c + 3; j++) {
          total[i][j] += avg;
          count[i][j]++;
        }
      }
    }
  }
  return image.map((row, i) =>
    row.map((v, j) => (count[i][j] ? Math.floor(total[i][j] / count[i][j]) : v))
  );
};

module.exports = { resultGrid };
