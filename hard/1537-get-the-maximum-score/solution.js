/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
var maxSum = function (nums1, nums2) {
  const MOD = 1000000007;
  const n = nums1.length;
  const m = nums2.length;
  let i = 0;
  let j = 0;
  // Sums stay below 2 * 10^12, well inside the exact range of a double.
  let sum1 = 0;
  let sum2 = 0;
  while (i < n || j < m) {
    if (j === m || (i < n && nums1[i] < nums2[j])) {
      sum1 += nums1[i++];
    } else if (i === n || nums1[i] > nums2[j]) {
      sum2 += nums2[j++];
    } else {
      // Common value: both paths meet here, keep the better one.
      const best = Math.max(sum1, sum2) + nums1[i];
      sum1 = sum2 = best;
      i++;
      j++;
    }
  }
  return Math.max(sum1, sum2) % MOD;
};

module.exports = { maxSum };
