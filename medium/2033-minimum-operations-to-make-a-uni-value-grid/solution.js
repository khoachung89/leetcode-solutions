/**
 * @param {number[][]} grid
 * @param {number} x
 * @return {number}
 */
var minOperations = function (grid, x) {
  const vals = grid.flat().sort((a, b) => a - b);
  const r = vals[0] % x;
  for (const v of vals) if (v % x !== r) return -1; // some cell can never reach the others
  const median = vals[vals.length >> 1];
  let ops = 0;
  for (const v of vals) ops += Math.abs(v - median) / x;
  return ops;
};

module.exports = { minOperations };
