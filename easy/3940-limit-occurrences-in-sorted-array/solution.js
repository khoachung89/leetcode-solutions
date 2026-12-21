/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
var limitOccurrences = function (nums, k) {
  // in-place write pointer: keep nums[i] unless it would be the (k+1)-th copy
  let w = 0;
  for (let i = 0; i < nums.length; i++) {
    const x = nums[i];
    // sorted input: the k-th kept item back equals x exactly when x already has k copies
    if (w < k || nums[w - k] !== x) nums[w++] = x;
  }
  return nums.slice(0, w);
};

module.exports = { limitOccurrences };
