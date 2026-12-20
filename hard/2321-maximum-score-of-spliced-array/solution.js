/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
var maximumsSplicedArray = function (nums1, nums2) {
  // largest sum of (b[i] - a[i]) over a subarray, or 0 for no swap (Kadane)
  const bestGain = (a, b) => {
    let best = 0;
    let cur = 0;
    for (let i = 0; i < a.length; i++) {
      cur = Math.max(0, cur + b[i] - a[i]);
      best = Math.max(best, cur);
    }
    return best;
  };
  const sum = (arr) => arr.reduce((s, x) => s + x, 0);
  return Math.max(sum(nums1) + bestGain(nums1, nums2), sum(nums2) + bestGain(nums2, nums1));
};

module.exports = { maximumsSplicedArray };
