/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
var findLength = function (nums1, nums2) {
  const m = nums2.length;
  // dp[j]: length of the longest common run ending at the current nums1[i] and at nums2[j - 1]
  const dp = new Int32Array(m + 1);
  let best = 0;
  for (const a of nums1) {
    // right to left, so dp[j - 1] still holds the previous row's value
    for (let j = m; j > 0; j--) {
      if (a === nums2[j - 1]) {
        dp[j] = dp[j - 1] + 1; // extend the run that ended one step earlier in both
        if (dp[j] > best) best = dp[j];
      } else {
        dp[j] = 0; // a mismatch breaks the run
      }
    }
  }
  return best;
};

module.exports = { findLength };
