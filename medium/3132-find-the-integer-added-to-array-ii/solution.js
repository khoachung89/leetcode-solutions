/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
var minimumAddedInteger = function (nums1, nums2) {
  const a = [...nums1].sort((p, q) => p - q);
  const b = [...nums2].sort((p, q) => p - q);
  // the smallest kept value of a is a[0], a[1] or a[2]; a larger one gives a smaller x
  for (const start of [2, 1, 0]) {
    const x = b[0] - a[start];
    let j = 0; // matched prefix of b
    for (const v of a) if (j < b.length && v + x === b[j]) j++;
    if (j === b.length) return x; // b - x is a subsequence of a: at most two items skipped
  }
  return b[0] - a[0];
};

module.exports = { minimumAddedInteger };
