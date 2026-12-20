/**
 * @param {number[]} nums
 * @return {number}
 */
var maxValueAfterReverse = function (nums) {
  const n = nums.length;
  let base = 0;
  for (let i = 0; i + 1 < n; i++) base += Math.abs(nums[i] - nums[i + 1]);
  let gain = 0;
  let maxOfMins = -Infinity, minOfMaxs = Infinity;
  for (let i = 0; i + 1 < n; i++) {
    const a = nums[i], b = nums[i + 1];
    gain = Math.max(gain, Math.abs(nums[0] - b) - Math.abs(a - b));
    gain = Math.max(gain, Math.abs(a - nums[n - 1]) - Math.abs(a - b));
    maxOfMins = Math.max(maxOfMins, Math.min(a, b));
    minOfMaxs = Math.min(minOfMaxs, Math.max(a, b));
  }
  if (n > 1) gain = Math.max(gain, 2 * (maxOfMins - minOfMaxs));
  return base + gain;
};

module.exports = { maxValueAfterReverse };
