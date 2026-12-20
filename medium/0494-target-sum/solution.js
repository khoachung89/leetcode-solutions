/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
var findTargetSumWays = function (nums, target) {
  const total = nums.reduce((s, x) => s + x, 0);
  // P - N = target and P + N = total, so the plus-set must sum to (total + target) / 2
  if (Math.abs(target) > total || (total + target) % 2 !== 0) return 0;
  const goal = (total + target) / 2;
  const ways = new Array(goal + 1).fill(0);
  ways[0] = 1;
  for (const x of nums) {
    for (let s = goal; s >= x; s--) ways[s] += ways[s - x]; // backwards: each number used at most once
  }
  return ways[goal];
};

module.exports = { findTargetSumWays };
