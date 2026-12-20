/**
 * @param {number} rows
 * @param {number} cols
 * @param {number} rStart
 * @param {number} cStart
 * @return {number[][]}
 */
var spiralMatrixIII = function (rows, cols, rStart, cStart) {
  const dirs = [[0, 1], [1, 0], [0, -1], [-1, 0]]; // east, south, west, north
  const total = rows * cols;
  const out = [[rStart, cStart]];
  let r = rStart, c = cStart, step = 1, d = 0;
  while (out.length < total) {
    // Each run length is used twice, then it grows by one.
    for (let t = 0; t < 2; t++) {
      const [dr, dc] = dirs[d];
      for (let s = 0; s < step; s++) {
        r += dr;
        c += dc;
        if (r >= 0 && r < rows && c >= 0 && c < cols) out.push([r, c]);
      }
      d = (d + 1) % 4;
    }
    step++;
  }
  return out;
};

module.exports = { spiralMatrixIII };
