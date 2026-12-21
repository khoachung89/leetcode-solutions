/**
 * @param {number[]} nums
 * @param {number} k
 * @param {number} multiplier
 * @return {number[]}
 */
var getFinalState = function (nums, k, multiplier) {
  // the array is small: find the first minimum each time
  for (let op = 0; op < k; op++) {
    let best = 0;
    for (let i = 1; i < nums.length; i++) if (nums[i] < nums[best]) best = i;
    nums[best] *= multiplier;
  }
  return nums;
};

module.exports = { getFinalState };
