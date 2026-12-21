/**
 * @param {number[]} nums
 * @return {number}
 */
var minOperations = function (nums) {
  // one AND over the whole array makes every element equal
  return nums.every((x) => x === nums[0]) ? 0 : 1;
};

module.exports = { minOperations };
