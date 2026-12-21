/**
 * @param {number[]} nums
 * @return {number}
 */
var finalElement = function (nums) {
  // Alice can keep either end at once; Bob can always hold her to the larger end.
  return Math.max(nums[0], nums[nums.length - 1]);
};

module.exports = { finalElement };
