/**
 * @param {number[]} arr
 * @param {number} k
 * @return {number}
 */
var maxSumAfterPartitioning = function (arr, k) {
  const n = arr.length;
  // dp[i]: best total for the prefix arr[0..i).
  const dp = new Array(n + 1).fill(0);
  for (let i = 1; i <= n; i++) {
    let peak = 0;
    // The last block is arr[i-len .. i).
    for (let len = 1; len <= Math.min(k, i); len++) {
      peak = Math.max(peak, arr[i - len]);
      dp[i] = Math.max(dp[i], dp[i - len] + peak * len);
    }
  }
  return dp[n];
};

module.exports = { maxSumAfterPartitioning };
