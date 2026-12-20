/**
 * @param {number[]} nums
 * @param {number} x
 * @return {number}
 */
var minOperations = function (nums, x) {
  // Removing from both ends = keeping one middle block with sum total - x.
  let total = 0;
  for (const v of nums) total += v;
  const target = total - x;
  if (target < 0) return -1;
  const n = nums.length;
  let best = -1; // longest window with sum == target
  let windowSum = 0;
  let left = 0;
  for (let right = 0; right < n; right++) {
    windowSum += nums[right];
    while (windowSum > target) windowSum -= nums[left++];
    if (windowSum === target) best = Math.max(best, right - left + 1);
  }
  return best === -1 ? -1 : n - best;
};

module.exports = { minOperations };
