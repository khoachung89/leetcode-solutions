/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
var minAbsoluteSumDiff = function (nums1, nums2) {
  const MOD = 1000000007;
  const sorted1 = [...nums1].sort((x, y) => x - y);
  const n = sorted1.length;
  let total = 0; // at most 1e10, exact in a double
  let bestGain = 0;
  for (let j = 0; j < n; j++) {
    const a = nums1[j], b = nums2[j];
    const d = Math.abs(a - b);
    total += d;
    // Closest value to b among nums1: the neighbours of b's insertion point.
    let lo = 0, hi = n;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (sorted1[mid] < b) lo = mid + 1;
      else hi = mid;
    }
    if (lo < n) bestGain = Math.max(bestGain, d - (sorted1[lo] - b));
    if (lo > 0) bestGain = Math.max(bestGain, d - (b - sorted1[lo - 1]));
  }
  return (total - bestGain) % MOD;
};

module.exports = { minAbsoluteSumDiff };
