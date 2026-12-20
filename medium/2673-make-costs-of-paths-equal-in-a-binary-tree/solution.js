/**
 * @param {number} n
 * @param {number[]} cost
 * @return {number}
 */
var minIncrements = function (n, cost) {
  const c = [0, ...cost]; // 1-indexed: children of node i are 2i and 2i + 1
  let ops = 0;
  for (let i = n >> 1; i >= 1; i--) {
    const left = c[2 * i], right = c[2 * i + 1];
    ops += Math.abs(left - right);
    c[i] += Math.max(left, right);
  }
  return ops;
};

module.exports = { minIncrements };
