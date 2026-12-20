/**
 * @param {number[]} nums
 * @return {number}
 */
var maxArrayValue = function (nums) {
  // Sweep from the right, absorbing every value that fits into the running block.
  let cur = nums[nums.length - 1];
  let best = cur;
  for (let i = nums.length - 2; i >= 0; i--) {
    cur = nums[i] <= cur ? cur + nums[i] : nums[i];
    if (cur > best) best = cur;
  }
  return best;
};

module.exports = { maxArrayValue };
