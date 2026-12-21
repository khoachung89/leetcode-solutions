/**
 * @param {number[]} nums
 * @return {number}
 */
var longestGoodSubsequence = function (nums) {
  const n = nums.length;
  const isPrime = new Array(n).fill(false);
  for (let x = 2; x < n; x++) {
    isPrime[x] = true;
    for (let p = 2; p * p <= x; p++) if (x % p === 0) { isPrime[x] = false; break; }
  }
  // dp[j] = longest good subsequence that ends at index j (values do not matter)
  const dp = new Array(n).fill(1);
  for (let j = 0; j < n; j++)
    for (let i = 0; i < j; i++)
      if (isPrime[j - i] && dp[i] + 1 > dp[j]) dp[j] = dp[i] + 1;
  return Math.max(...dp);
};

module.exports = { longestGoodSubsequence };
