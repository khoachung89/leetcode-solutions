/**
 * @param {number[]} nums
 * @return {number}
 */
var longestNiceSubarray = function (nums) {
  let used = 0; // OR of the window; bits never overlap inside a nice window
  let left = 0;
  let best = 0;
  for (let right = 0; right < nums.length; right++) {
    const x = nums[right];
    while ((used & x) !== 0) {
      used ^= nums[left];
      left++;
    }
    used |= x;
    best = Math.max(best, right - left + 1);
  }
  return best;
};

module.exports = { longestNiceSubarray };
