/**
 * @param {number} m
 * @param {number} n
 * @param {number[][]} ops
 * @return {number}
 */
var maxCount = function (m, n, ops) {
  // Every operation covers a top-left rectangle, so the cells covered by
  // all of them (the maximum) form the intersection: min rows x min columns.
  let rows = m, cols = n;
  for (const [a, b] of ops) {
    rows = Math.min(rows, a);
    cols = Math.min(cols, b);
  }
  return rows * cols;
};

module.exports = { maxCount };
