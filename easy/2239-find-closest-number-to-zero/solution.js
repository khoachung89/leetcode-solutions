/**
 * @param {number[]} nums
 * @return {number}
 */
var findClosestNumber = function (nums) {
  let best = nums[0];
  for (const x of nums) {
    // Closer to zero wins; on a tie the larger value (the positive one) wins.
    if (Math.abs(x) < Math.abs(best) || (Math.abs(x) === Math.abs(best) && x > best)) best = x;
  }
  return best;
};

module.exports = { findClosestNumber };
