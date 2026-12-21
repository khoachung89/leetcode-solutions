/**
 * @param {number[]} nums
 * @return {number}
 */
var countGoodArrays = function (nums) {
  const MOD = 1_000_000_007;
  const MAXV = 100;
  // dp[v] = number of good prefixes ending with value v; dp[0] and dp[MAXV + 1] stay 0
  let dp = new Array(MAXV + 2).fill(0);
  for (let v = 1; v <= nums[0]; v++) dp[v] = 1;
  for (let i = 1; i < nums.length; i++) {
    const next = new Array(MAXV + 2).fill(0);
    for (let v = 1; v <= nums[i]; v++) next[v] = (dp[v - 1] + dp[v] + dp[v + 1]) % MOD;
    dp = next;
  }
  let total = 0;
  for (const x of dp) total = (total + x) % MOD;
  return total;
};

module.exports = { countGoodArrays };
