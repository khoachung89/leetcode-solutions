/**
 * @param {number[]} nums
 * @return {string}
 */
var optimalDivision = function (nums) {
  if (nums.length <= 2) return nums.join("/");
  // Keep the first number as numerator and divide it by the smallest
  // possible denominator: nums[1] divided by every other number.
  return nums[0] + "/(" + nums.slice(1).join("/") + ")";
};

module.exports = { optimalDivision };
