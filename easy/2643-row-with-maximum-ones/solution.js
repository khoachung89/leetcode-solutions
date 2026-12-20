/**
 * @param {number[][]} mat
 * @return {number[]}
 */
var rowAndMaximumOnes = function (mat) {
  let bestRow = 0;
  let bestCount = -1;
  mat.forEach((row, i) => {
    const ones = row.reduce((s, v) => s + v, 0);
    if (ones > bestCount) {
      // strictly greater keeps the smallest index on ties
      bestRow = i;
      bestCount = ones;
    }
  });
  return [bestRow, bestCount];
};

module.exports = { rowAndMaximumOnes };
