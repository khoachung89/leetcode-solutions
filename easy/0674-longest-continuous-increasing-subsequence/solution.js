/**
 * @param {number[]} nums
 * @return {number}
 */
var findLengthOfLCIS = function (nums) {
  let best = 0;
  let run = 0;
  for (let i = 0; i < nums.length; i++) {
    // Extend the current run if it keeps rising, otherwise start a new run here.
    run = i > 0 && nums[i - 1] < nums[i] ? run + 1 : 1;
    best = Math.max(best, run);
  }
  return best;
};

module.exports = { findLengthOfLCIS };
