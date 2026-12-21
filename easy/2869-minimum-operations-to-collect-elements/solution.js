/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var minOperations = function (nums, k) {
  const seen = new Set();
  let ops = 0;
  for (let i = nums.length - 1; i >= 0; i--) {
    ops++;
    if (nums[i] <= k) {
      seen.add(nums[i]);
      if (seen.size === k) return ops;
    }
  }
  return ops;
};

module.exports = { minOperations };
