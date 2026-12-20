/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
var minNumber = function (nums1, nums2) {
  const inFirst = new Set(nums1);
  let best = 10;
  for (const d of nums2) if (inFirst.has(d) && d < best) best = d;
  if (best < 10) return best;
  const a = Math.min(...nums1), b = Math.min(...nums2);
  return Math.min(a, b) * 10 + Math.max(a, b);
};

module.exports = { minNumber };
