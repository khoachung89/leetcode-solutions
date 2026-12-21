/**
 * @param {number[]} nums
 * @return {number}
 */
var maxAdjacentDistance = function (nums) {
  const n = nums.length;
  let best = 0;
  for (let i = 0; i < n; i++) {
    best = Math.max(best, Math.abs(nums[i] - nums[(i + 1) % n]));
  }
  return best;
};

module.exports = { maxAdjacentDistance };
