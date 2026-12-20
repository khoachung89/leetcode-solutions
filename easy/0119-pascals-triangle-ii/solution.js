/**
 * @param {number} rowIndex
 * @return {number[]}
 */
var getRow = function (rowIndex) {
  const row = new Array(rowIndex + 1).fill(1);
  for (let i = 2; i <= rowIndex; i++) {
    // Turn row i-1 into row i in place. Going right to left means
    // row[j - 1] is still the old value when row[j] needs it.
    for (let j = i - 1; j >= 1; j--) row[j] += row[j - 1];
  }
  return row;
};

module.exports = { getRow };
