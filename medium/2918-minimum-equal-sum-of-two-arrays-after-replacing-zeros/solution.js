/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
var minSum = function (nums1, nums2) {
  // Smallest reachable sum of each array: every zero becomes 1.
  let zeros1 = 0, zeros2 = 0, low1 = 0, low2 = 0;
  for (const x of nums1) {
    if (x === 0) zeros1++;
    low1 += x === 0 ? 1 : x;
  }
  for (const x of nums2) {
    if (x === 0) zeros2++;
    low2 += x === 0 ? 1 : x;
  }
  // An array without zeros has a fixed sum and cannot grow.
  if ((zeros1 === 0 && low1 < low2) || (zeros2 === 0 && low2 < low1)) return -1;
  return Math.max(low1, low2);
};

module.exports = { minSum };
