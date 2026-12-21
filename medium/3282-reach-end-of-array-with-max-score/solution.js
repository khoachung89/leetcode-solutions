/**
 * @param {number[]} nums
 * @return {number}
 */
var findMaximumScore = function (nums) {
  // each step from i pays nums[i]; the best value to pay with is the largest seen so far
  let total = 0;
  let best = 0;
  for (let i = 0; i < nums.length - 1; i++) {
    best = Math.max(best, nums[i]);
    total += best;
  }
  return total;
};

module.exports = { findMaximumScore };
