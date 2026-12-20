/**
 * @param {number[]} nums
 * @return {number}
 */
var findPeakElement = function (nums) {
  let lo = 0;
  let hi = nums.length - 1;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (nums[mid] < nums[mid + 1]) lo = mid + 1; // uphill: a peak exists to the right
    else hi = mid; // downhill: mid or something left of it is a peak
  }
  return lo;
};

module.exports = { findPeakElement };
