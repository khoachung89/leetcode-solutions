/**
 * @param {number[][]} grid
 * @return {number[]}
 */
var findMissingAndRepeatedValues = function (grid) {
  const n2 = grid.length * grid.length;
  const seen = new Array(n2 + 1).fill(0); // how many times each value 1..n^2 appears
  for (const row of grid) for (const v of row) seen[v]++;
  let repeated = 0, missing = 0;
  for (let v = 1; v <= n2; v++) {
    if (seen[v] === 2) repeated = v;
    else if (seen[v] === 0) missing = v;
  }
  return [repeated, missing];
};

module.exports = { findMissingAndRepeatedValues };
