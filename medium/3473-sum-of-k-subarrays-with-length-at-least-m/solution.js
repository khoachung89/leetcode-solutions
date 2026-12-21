/**
 * @param {number[]} nums
 * @param {number} k
 * @param {number} m
 * @return {number}
 */
var maxSum = function (nums, k, m) {
  const n = nums.length;
  const NEG = -Infinity;
  const pre = new Array(n + 1).fill(0);
  for (let i = 0; i < n; i++) pre[i + 1] = pre[i] + nums[i];
  // dp[i]: best sum of t subarrays inside the first i elements
  let dp = new Array(n + 1).fill(0); // t = 0
  for (let t = 0; t < k; t++) {
    const ndp = new Array(n + 1).fill(NEG);
    let best = NEG; // max over j <= i - m of dp[j] - pre[j]
    for (let i = 1; i <= n; i++) {
      if (i >= m && dp[i - m] !== NEG) best = Math.max(best, dp[i - m] - pre[i - m]);
      ndp[i] = Math.max(ndp[i - 1], best + pre[i]);
    }
    dp = ndp;
  }
  return dp[n];
};

module.exports = { maxSum };
