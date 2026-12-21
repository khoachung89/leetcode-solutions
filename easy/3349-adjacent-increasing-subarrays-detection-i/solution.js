/**
 * @param {number[]} nums
 * @param {number} k
 * @return {boolean}
 */
var hasIncreasingSubarrays = function (nums, k) {
  let prev = 0; // length of the previous strictly increasing run
  let cur = 0; // length of the current one
  for (let i = 0; i < nums.length; i++) {
    if (i > 0 && nums[i] > nums[i - 1]) cur++;
    else {
      prev = cur;
      cur = 1;
    }
    if (cur >= 2 * k || Math.min(prev, cur) >= k) return true;
  }
  return false;
};

module.exports = { hasIncreasingSubarrays };
