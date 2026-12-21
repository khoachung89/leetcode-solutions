/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var countPartitions = function (nums, k) {
  const MOD = 1000000007;
  const n = nums.length;
  // dp[i] = ways to split nums[0..i-1]; pre[i] = dp[0] + ... + dp[i-1]
  const dp = new Array(n + 1).fill(0);
  const pre = new Array(n + 2).fill(0);
  dp[0] = 1;
  pre[1] = 1;
  // deques of indexes as arrays with head pointers; values decreasing / increasing
  const maxq = [], minq = [];
  let maxHead = 0, minHead = 0, left = 0;
  for (let i = 0; i < n; i++) {
    const x = nums[i];
    while (maxq.length > maxHead && nums[maxq[maxq.length - 1]] <= x) maxq.pop();
    maxq.push(i);
    while (minq.length > minHead && nums[minq[minq.length - 1]] >= x) minq.pop();
    minq.push(i);
    while (nums[maxq[maxHead]] - nums[minq[minHead]] > k) {
      left++;
      if (maxq[maxHead] < left) maxHead++;
      if (minq[minHead] < left) minHead++;
    }
    // the last segment is nums[j..i] for any j in [left, i]
    dp[i + 1] = (pre[i + 1] - pre[left] + MOD) % MOD;
    pre[i + 2] = (pre[i + 1] + dp[i + 1]) % MOD;
  }
  return dp[n];
};

module.exports = { countPartitions };
