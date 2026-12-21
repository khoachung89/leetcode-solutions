/**
 * @param {number[]} nums
 * @return {number}
 */
var minimumOperations = function (nums) {
  const seen = new Set();
  for (let i = nums.length - 1; i >= 0; i--) {
    // nums[0..i] must all be removed, three at a time
    if (seen.has(nums[i])) return Math.floor(i / 3) + 1;
    seen.add(nums[i]);
  }
  return 0;
};

module.exports = { minimumOperations };
