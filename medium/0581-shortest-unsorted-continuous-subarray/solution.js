/**
 * @param {number[]} nums
 * @return {number}
 */
var findUnsortedSubarray = function (nums) {
  const n = nums.length;
  // Right edge: last index smaller than the maximum seen before it.
  let hi = -1, runMax = -Infinity;
  for (let i = 0; i < n; i++) {
    if (nums[i] < runMax) hi = i;
    else runMax = nums[i];
  }
  if (hi === -1) return 0; // already sorted
  // Left edge: last index (scanning leftwards) larger than the minimum after it.
  let lo = 0, runMin = Infinity;
  for (let i = n - 1; i >= 0; i--) {
    if (nums[i] > runMin) lo = i;
    else runMin = nums[i];
  }
  return hi - lo + 1;
};

module.exports = { findUnsortedSubarray };
