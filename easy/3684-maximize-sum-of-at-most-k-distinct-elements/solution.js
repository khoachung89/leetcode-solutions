/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
var maxKDistinct = function (nums, k) {
  // all values are positive, so taking more distinct values never hurts
  return [...new Set(nums)].sort((a, b) => b - a).slice(0, k);
};

module.exports = { maxKDistinct };
