/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var largestSumOfAverages = function (nums, k) {
  const n = nums.length;
  const prefix = new Array(n + 1).fill(0);
  for (let i = 0; i < n; i++) prefix[i + 1] = prefix[i] + nums[i];
  const avg = (i, j) => (prefix[j] - prefix[i]) / (j - i); // average of nums[i..j-1]

  // dp[i]: best score for the suffix starting at i split into at most `groups` parts
  const dp = [];
  for (let i = 0; i < n; i++) dp.push(avg(i, n)); // one group
  for (let g = 1; g < k; g++) {
    for (let i = 0; i < n; i++) {
      // left to right: dp[j] for j > i still holds one group fewer
      for (let j = i + 1; j < n; j++) dp[i] = Math.max(dp[i], avg(i, j) + dp[j]);
    }
  }
  return dp[0];
};

module.exports = { largestSumOfAverages };
