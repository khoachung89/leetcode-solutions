/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
var minOperations = function (nums1, nums2) {
  if (6 * nums1.length < nums2.length || 6 * nums2.length < nums1.length) return -1;
  let s1 = nums1.reduce((a, b) => a + b, 0);
  let s2 = nums2.reduce((a, b) => a + b, 0);
  if (s1 > s2) {
    [nums1, nums2] = [nums2, nums1];
    [s1, s2] = [s2, s1];
  }
  let diff = s2 - s1;
  // gain[g] = how many single operations can close the gap by exactly g.
  const gain = new Array(6).fill(0);
  for (const x of nums1) gain[6 - x]++; // raise a small-side value to 6
  for (const y of nums2) gain[y - 1]++; // lower a big-side value to 1
  let ops = 0;
  for (let g = 5; g >= 1 && diff > 0; g--) {
    const take = Math.min(gain[g], Math.ceil(diff / g));
    ops += take;
    diff -= take * g;
  }
  return ops;
};

module.exports = { minOperations };
