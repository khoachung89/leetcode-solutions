/**
 * @param {number[][]} matrix
 * @return {number}
 */
var largestSubmatrix = function (matrix) {
  const cols = matrix[0].length;
  const heights = new Array(cols).fill(0); // consecutive 1s ending at the current row, per column
  let best = 0;
  for (const row of matrix) {
    for (let c = 0; c < cols; c++) {
      heights[c] = row[c] === 1 ? heights[c] + 1 : 0;
    }
    const ordered = heights.slice().sort((a, b) => b - a);
    for (let k = 0; k < cols && ordered[k] > 0; k++) {
      // the k + 1 tallest columns all reach at least height ordered[k]
      best = Math.max(best, ordered[k] * (k + 1));
    }
  }
  return best;
};

module.exports = { largestSubmatrix };
