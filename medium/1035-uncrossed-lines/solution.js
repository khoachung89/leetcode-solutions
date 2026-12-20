/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
var maxUncrossedLines = function (nums1, nums2) {
  // This is the longest common subsequence of the two arrays.
  // dp[j] = answer for the current prefix of nums1 and the first j items of nums2.
  const dp = new Array(nums2.length + 1).fill(0);
  for (const a of nums1) {
    let diag = 0; // dp value of the previous row at column j - 1
    for (let j = 1; j <= nums2.length; j++) {
      const above = dp[j];
      dp[j] = a === nums2[j - 1] ? diag + 1 : Math.max(dp[j], dp[j - 1]);
      diag = above;
    }
  }
  return dp[nums2.length];
};

module.exports = { maxUncrossedLines };
