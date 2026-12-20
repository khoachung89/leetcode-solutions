/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var countPartitions = function (nums, k) {
  const MOD = 1000000007;
  let sum = 0;
  for (const x of nums) sum += x;
  if (sum < 2 * k) return 0;
  // dp[s] = number of subsets whose sum is exactly s (only s < k matters).
  const dp = new Array(k).fill(0);
  dp[0] = 1;
  let total = 1;
  for (const x of nums) {
    total = (total * 2) % MOD;
    for (let s = k - 1; s >= x; s--) dp[s] = (dp[s] + dp[s - x]) % MOD;
  }
  let small = 0;
  for (const v of dp) small = (small + v) % MOD;
  // A subset with sum < k ruins the partition whether it is the first or the second group.
  return (((total - 2 * small) % MOD) + MOD) % MOD;
};

module.exports = { countPartitions };
