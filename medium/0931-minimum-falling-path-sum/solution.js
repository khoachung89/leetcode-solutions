/**
 * @param {number[][]} matrix
 * @return {number}
 */
var minFallingPathSum = function (matrix) {
  const n = matrix.length;
  let prev = [...matrix[0]]; // best path sum ending at each cell of the row above
  for (let r = 1; r < n; r++) {
    const cur = new Array(n);
    for (let c = 0; c < n; c++) {
      let best = prev[c];
      if (c > 0) best = Math.min(best, prev[c - 1]);
      if (c < n - 1) best = Math.min(best, prev[c + 1]);
      cur[c] = matrix[r][c] + best;
    }
    prev = cur;
  }
  return Math.min(...prev);
};

module.exports = { minFallingPathSum };
