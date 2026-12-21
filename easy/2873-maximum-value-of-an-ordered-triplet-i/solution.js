/**
 * @param {number[]} nums
 * @return {number}
 */
var maximumTripletValue = function (nums) {
  let best = 0;
  let maxI = 0; // largest value seen so far (candidate nums[i])
  let maxDiff = 0; // largest nums[i] - nums[j] with i < j seen so far
  for (const x of nums) {
    best = Math.max(best, maxDiff * x); // x plays nums[k]
    maxDiff = Math.max(maxDiff, maxI - x); // x plays nums[j]
    maxI = Math.max(maxI, x); // x plays nums[i]
  }
  return best;
};

module.exports = { maximumTripletValue };
