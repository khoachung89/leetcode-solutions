/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
var maxNonDecreasingLength = function (nums1, nums2) {
  // end1 / end2: longest valid run ending at i that picks nums1[i] / nums2[i]
  let end1 = 1, end2 = 1, best = 1;
  for (let i = 1; i < nums1.length; i++) {
    const a = nums1[i], b = nums2[i], pa = nums1[i - 1], pb = nums2[i - 1];
    const new1 = Math.max(pa <= a ? end1 + 1 : 1, pb <= a ? end2 + 1 : 1);
    const new2 = Math.max(pa <= b ? end1 + 1 : 1, pb <= b ? end2 + 1 : 1);
    end1 = new1;
    end2 = new2;
    best = Math.max(best, end1, end2);
  }
  return best;
};

module.exports = { maxNonDecreasingLength };
