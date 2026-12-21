/**
 * @param {number[]} nums
 * @return {number}
 */
var longestSubarray = function (nums) {
  let best = 2, cur = 2; // any two neighbours form a valid subarray
  for (let i = 2; i < nums.length; i++) {
    if (nums[i] === nums[i - 1] + nums[i - 2]) cur++; // the run keeps going
    else cur = 2; // restart with nums[i-1], nums[i]
    best = Math.max(best, cur);
  }
  return best;
};

module.exports = { longestSubarray };
