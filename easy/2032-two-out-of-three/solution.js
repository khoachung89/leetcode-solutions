/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @param {number[]} nums3
 * @return {number[]}
 */
var twoOutOfThree = function (nums1, nums2, nums3) {
  const mask = new Map(); // value -> bitmask of the arrays that contain it
  [nums1, nums2, nums3].forEach((arr, bit) => {
    for (const v of arr) mask.set(v, (mask.get(v) || 0) | (1 << bit));
  });
  const result = [];
  for (const [v, m] of mask) {
    // m has at least two bits set exactly when m is not 0 and not a power of two.
    if ((m & (m - 1)) !== 0) result.push(v);
  }
  return result;
};

module.exports = { twoOutOfThree };
