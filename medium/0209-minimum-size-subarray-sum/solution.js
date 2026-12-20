/**
 * @param {number} target
 * @param {number[]} nums
 * @return {number}
 */
var minSubArrayLen = function (target, nums) {
  let best = nums.length + 1;
  let window = 0;
  let left = 0;
  for (let right = 0; right < nums.length; right++) {
    window += nums[right];
    // shrink while the window still reaches the target
    while (window >= target) {
      best = Math.min(best, right - left + 1);
      window -= nums[left++];
    }
  }
  return best <= nums.length ? best : 0;
};

module.exports = { minSubArrayLen };
