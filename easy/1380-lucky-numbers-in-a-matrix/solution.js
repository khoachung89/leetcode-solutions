/**
 * @param {number[][]} matrix
 * @return {number[]}
 */
var luckyNumbers = function (matrix) {
  const rowMins = new Set(matrix.map((row) => Math.min(...row)));
  const result = [];
  for (let c = 0; c < matrix[0].length; c++) {
    let colMax = -Infinity;
    for (const row of matrix) colMax = Math.max(colMax, row[c]);
    // Values are distinct, so a column maximum that is also a row minimum is lucky.
    if (rowMins.has(colMax)) result.push(colMax);
  }
  return result;
};

module.exports = { luckyNumbers };
