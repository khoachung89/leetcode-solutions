/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var constrainedSubsetSum = function (nums, k) {
  const n = nums.length;
  const dp = new Array(n); // dp[i] = best sum of a valid subsequence ending at i
  const dq = new Array(n); // indices with decreasing dp values, all within the last k
  let head = 0;
  let tail = 0;
  let best = nums[0];
  for (let i = 0; i < n; i++) {
    if (head < tail && dq[head] < i - k) head++; // too far back to be the previous pick
    dp[i] = nums[i] + Math.max(0, head < tail ? dp[dq[head]] : 0);
    best = Math.max(best, dp[i]);
    while (head < tail && dp[dq[tail - 1]] <= dp[i]) tail--; // never better than i later
    dq[tail++] = i;
  }
  return best;
};

module.exports = { constrainedSubsetSum };
