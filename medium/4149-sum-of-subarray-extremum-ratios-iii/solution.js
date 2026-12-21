/**
 * floor(min / max) is 1 when all elements are equal and 0 otherwise,
 * so count the subarrays that lie inside runs of equal values.
 * @param {number[]} nums
 * @return {number}
 */
var extremumRatioSum = function (nums) {
  let total = 0, run = 0;
  for (let i = 0; i < nums.length; i++) {
    run = i > 0 && nums[i - 1] === nums[i] ? run + 1 : 1;
    total += run; // subarrays of the current run that end at i
  }
  return total;
};

module.exports = { extremumRatioSum };
