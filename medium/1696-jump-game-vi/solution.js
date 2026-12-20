/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var maxResult = function (nums, k) {
  const n = nums.length;
  const dp = new Array(n).fill(0); // dp[i] = best score of a path from 0 that ends at i
  dp[0] = nums[0];
  const dq = new Array(n); // indices with decreasing dp values
  let head = 0;
  let tail = 0;
  dq[tail++] = 0;
  for (let i = 1; i < n; i++) {
    if (dq[head] < i - k) head++; // front index is out of jump range
    dp[i] = nums[i] + dp[dq[head]];
    while (tail > head && dp[dq[tail - 1]] <= dp[i]) tail--; // dominated
    dq[tail++] = i;
  }
  return dp[n - 1];
};

module.exports = { maxResult };
