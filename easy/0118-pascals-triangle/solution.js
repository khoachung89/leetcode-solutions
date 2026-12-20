/**
 * @param {number} numRows
 * @return {number[][]}
 */
var generate = function (numRows) {
  const rows = [[1]];
  for (let i = 1; i < numRows; i++) {
    const prev = rows[i - 1];
    const row = new Array(prev.length + 1).fill(1);
    // Each inner entry is the sum of the two entries just above it.
    for (let j = 1; j < prev.length; j++) row[j] = prev[j - 1] + prev[j];
    rows.push(row);
  }
  return rows.slice(0, numRows);
};

module.exports = { generate };
