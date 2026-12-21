/**
 * @param {number[]} nums
 * @return {number}
 */
var maxIncreasingSubarrays = function (nums) {
  let prev = 0; // length of the previous strictly increasing run
  let cur = 0; // length of the current one
  let best = 0;
  for (let i = 0; i < nums.length; i++) {
    if (i > 0 && nums[i] > nums[i - 1]) cur++;
    else {
      prev = cur;
      cur = 1;
    }
    best = Math.max(best, Math.floor(cur / 2), Math.min(prev, cur));
  }
  return best;
};

module.exports = { maxIncreasingSubarrays };
