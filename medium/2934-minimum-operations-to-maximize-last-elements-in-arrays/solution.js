/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
var minOperations = function (nums1, nums2) {
  const n = nums1.length;
  // a, b: the final last elements of nums1 and nums2.
  const count = (a, b) => {
    let ops = 0;
    for (let i = 0; i < n - 1; i++) {
      const x = nums1[i], y = nums2[i];
      if (x <= a && y <= b) continue; // fine as it is
      if (y <= a && x <= b) ops++; // fine only after a swap
      else return -1;
    }
    return ops;
  };
  const keep = count(nums1[n - 1], nums2[n - 1]);
  const swap = count(nums2[n - 1], nums1[n - 1]);
  if (keep === -1) return -1; // swapping the last pair cannot help either (same pair, mirrored)
  return Math.min(keep, swap + 1);
};

module.exports = { minOperations };
