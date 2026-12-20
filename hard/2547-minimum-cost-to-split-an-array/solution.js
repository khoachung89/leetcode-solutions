/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var minCost = function (nums, k) {
  const n = nums.length;
  const dp = new Array(n + 1).fill(Infinity);
  dp[0] = 0;
  const cnt = new Int32Array(n);
  for (let i = 1; i <= n; i++) {
    cnt.fill(0);
    let trimmed = 0;
    let best = Infinity;
    for (let j = i - 1; j >= 0; j--) {
      const x = nums[j];
      cnt[x]++;
      if (cnt[x] === 2) trimmed += 2;
      else if (cnt[x] > 2) trimmed += 1;
      best = Math.min(best, dp[j] + k + trimmed);
    }
    dp[i] = best;
  }
  return dp[n];
};

module.exports = { minCost };
