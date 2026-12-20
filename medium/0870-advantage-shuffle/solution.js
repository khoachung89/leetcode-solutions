/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number[]}
 */
var advantageCount = function (nums1, nums2) {
  const a = [...nums1].sort((x, y) => x - y);
  const order = nums2.map((_, i) => i).sort((i, j) => nums2[j] - nums2[i]);
  let lo = 0;
  let hi = a.length - 1;
  const res = new Array(nums2.length).fill(0);
  for (const i of order) {
    // strongest opponent first
    if (a[hi] > nums2[i]) res[i] = a[hi--]; // our strongest wins this one
    else res[i] = a[lo++]; // nothing wins: sacrifice our weakest
  }
  return res;
};

module.exports = { advantageCount };
