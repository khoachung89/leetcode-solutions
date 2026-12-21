/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
var minOperations = function (nums1, nums2) {
  const target = nums2[nums2.length - 1];
  let total = 1; // the single append
  let extra = Infinity;
  for (let i = 0; i < nums1.length; i++) {
    const a = nums1[i], b = nums2[i];
    total += Math.abs(a - b);
    if (Math.min(a, b) <= target && target <= Math.max(a, b)) extra = 0;
    else extra = Math.min(extra, Math.abs(a - target), Math.abs(b - target));
  }
  return total + extra;
};

module.exports = { minOperations };
