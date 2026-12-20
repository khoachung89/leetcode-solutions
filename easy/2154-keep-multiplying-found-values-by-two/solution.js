/**
 * @param {number[]} nums
 * @param {number} original
 * @return {number}
 */
var findFinalValue = function (nums, original) {
  const present = new Set(nums);
  while (present.has(original)) original *= 2;
  return original;
};

module.exports = { findFinalValue };
