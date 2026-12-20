/**
 * @param {number[]} nums
 * @return {number}
 */
var specialPerm = function (nums) {
  const MOD = 1000000007;
  const n = nums.length;
  const full = (1 << n) - 1;
  // dp[mask * n + last]: orderings of the elements in mask that end with nums[last]
  const dp = new Array((1 << n) * n).fill(0);
  for (let i = 0; i < n; i++) dp[(1 << i) * n + i] = 1;
  for (let mask = 1; mask <= full; mask++) {
    for (let last = 0; last < n; last++) {
      const ways = dp[mask * n + last];
      if (ways === 0) continue;
      for (let nxt = 0; nxt < n; nxt++) {
        if ((mask >> nxt) & 1) continue;
        if (nums[nxt] % nums[last] === 0 || nums[last] % nums[nxt] === 0) {
          const k = (mask | (1 << nxt)) * n + nxt;
          dp[k] = (dp[k] + ways) % MOD;
        }
      }
    }
  }
  let total = 0;
  for (let last = 0; last < n; last++) total = (total + dp[full * n + last]) % MOD;
  return total;
};

module.exports = { specialPerm };
