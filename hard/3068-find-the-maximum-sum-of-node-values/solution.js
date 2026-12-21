/**
 * @param {number[]} nums
 * @param {number} k
 * @param {number[][]} edges
 * @return {number}
 */
var maximumValueSum = function (nums, k, edges) {
  // along a path, operations cancel on inner nodes: any even-size set of nodes can be flipped
  let total = 0, flips = 0, minLoss = Infinity;
  for (const x of nums) {
    const y = x ^ k;
    total += Math.max(x, y);
    if (y > x) flips++;
    minLoss = Math.min(minLoss, Math.abs(x - y));
  }
  return flips % 2 === 1 ? total - minLoss : total;
};

module.exports = { maximumValueSum };
