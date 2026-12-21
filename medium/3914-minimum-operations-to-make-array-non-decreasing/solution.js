/**
 * @param {number[]} nums
 * @return {number}
 */
var minOperations = function (nums) {
  // Each drop nums[i-1] > nums[i] must be paid for once; an operation on
  // nums[i..n-1] closes the drop at i and opens no new one. Total < 2^53.
  let total = 0;
  for (let i = 1; i < nums.length; i++) {
    if (nums[i - 1] > nums[i]) total += nums[i - 1] - nums[i];
  }
  return total;
};

module.exports = { minOperations };
