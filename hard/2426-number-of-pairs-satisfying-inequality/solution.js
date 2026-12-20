/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @param {number} diff
 * @return {number}
 */
var numberOfPairs = function (nums1, nums2, diff) {
  // With d[i] = nums1[i] - nums2[i] the condition becomes d[i] <= d[j] + diff for i < j.
  // Count earlier d values with a Fenwick tree over the value range.
  const LIMIT = 20000; // |d| <= 2 * 10^4
  const size = 2 * LIMIT + 1;
  const tree = new Int32Array(size + 1);
  let pairs = 0;
  for (let j = 0; j < nums1.length; j++) {
    const d = nums1[j] - nums2[j];
    // how many earlier values are <= d + diff
    const q = Math.min(d + diff, LIMIT);
    if (q >= -LIMIT) {
      for (let i = q + LIMIT + 1; i > 0; i -= i & -i) pairs += tree[i];
    }
    for (let i = d + LIMIT + 1; i <= size; i += i & -i) tree[i]++;
  }
  return pairs;
};

module.exports = { numberOfPairs };
