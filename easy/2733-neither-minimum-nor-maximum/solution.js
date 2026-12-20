/**
 * @param {number[]} nums
 * @return {number}
 */
var findNonMinOrMax = function (nums) {
  if (nums.length < 3) return -1;
  // Values are distinct: the median of any three is neither the global min nor max.
  const [a, b, c] = nums;
  return a + b + c - Math.min(a, b, c) - Math.max(a, b, c);
};

module.exports = { findNonMinOrMax };
