/**
 * @param {number[]} nums
 * @return {number}
 */
var maxSubarraySumCircular = function (nums) {
  let total = 0;
  let curMax = 0;
  let curMin = 0;
  let bestMax = nums[0];
  let bestMin = nums[0];
  for (const x of nums) {
    total += x;
    curMax = Math.max(curMax + x, x);
    bestMax = Math.max(bestMax, curMax);
    curMin = Math.min(curMin + x, x);
    bestMin = Math.min(bestMin, curMin);
  }
  if (bestMax < 0) return bestMax; // all negative: wrapping would leave nothing
  return Math.max(bestMax, total - bestMin);
};

module.exports = { maxSubarraySumCircular };
