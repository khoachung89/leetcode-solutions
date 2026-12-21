/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var maxTotalValue = function (nums, k) {
  let hi = nums[0];
  let lo = nums[0];
  for (const x of nums) {
    if (x > hi) hi = x;
    if (x < lo) lo = x;
  }
  // The whole array has the largest possible max - min, and it may be chosen k times.
  return k * (hi - lo);
};

module.exports = { maxTotalValue };
