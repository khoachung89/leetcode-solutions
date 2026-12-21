/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var maxSubarrayLength = function (nums, k) {
  const freq = new Map();
  let left = 0, best = 0;
  for (let right = 0; right < nums.length; right++) {
    const x = nums[right];
    freq.set(x, (freq.get(x) || 0) + 1);
    while (freq.get(x) > k) {
      freq.set(nums[left], freq.get(nums[left]) - 1);
      left++;
    }
    best = Math.max(best, right - left + 1);
  }
  return best;
};

module.exports = { maxSubarrayLength };
