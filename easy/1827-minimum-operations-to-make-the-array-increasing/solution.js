/**
 * @param {number[]} nums
 * @return {number}
 */
var minOperations = function (nums) {
  let ops = 0;
  let prev = nums[0];
  for (let i = 1; i < nums.length; i++) {
    // Raise nums[i] just enough to exceed prev; raising more only costs more.
    const need = Math.max(nums[i], prev + 1);
    ops += need - nums[i];
    prev = need;
  }
  return ops;
};

module.exports = { minOperations };
