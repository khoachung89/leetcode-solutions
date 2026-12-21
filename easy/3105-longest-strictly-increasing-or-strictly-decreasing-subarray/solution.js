/**
 * @param {number[]} nums
 * @return {number}
 */
var longestMonotonicSubarray = function (nums) {
  let best = 1, inc = 1, dec = 1; // run lengths ending at the current element
  for (let i = 1; i < nums.length; i++) {
    inc = nums[i] > nums[i - 1] ? inc + 1 : 1;
    dec = nums[i] < nums[i - 1] ? dec + 1 : 1;
    best = Math.max(best, inc, dec);
  }
  return best;
};

module.exports = { longestMonotonicSubarray };
