/**
 * @param {number[]} nums
 * @return {number}
 */
var minOperations = function (nums) {
  const seen = new Set();
  for (let i = nums.length - 1; i >= 0; i--) {
    if (seen.has(nums[i])) return Math.floor(i / 3) + 1; // index i must be removed
    seen.add(nums[i]);
  }
  return 0;
};

module.exports = { minOperations };
