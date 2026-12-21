/**
 * @param {number[]} nums
 * @return {number}
 */
var longestGoodSubsequence = function (nums) {
  const n = nums.length;
  const limit = Math.max(...nums) - Math.min(...nums);
  // sieve of Eratosthenes up to the largest possible difference (1 = composite)
  const composite = new Uint8Array(limit + 1);
  composite[0] = 1;
  if (limit >= 1) composite[1] = 1;
  for (let p = 2; p * p <= limit; p++)
    if (!composite[p]) for (let q = p * p; q <= limit; q += p) composite[q] = 1;
  const dp = new Array(n).fill(1); // dp[j] = longest good subsequence ending at j
  let best = 1;
  for (let j = 0; j < n; j++) {
    for (let i = 0; i < j; i++)
      if (!composite[Math.abs(nums[j] - nums[i])] && dp[i] + 1 > dp[j]) dp[j] = dp[i] + 1;
    best = Math.max(best, dp[j]);
  }
  return best;
};

module.exports = { longestGoodSubsequence };
