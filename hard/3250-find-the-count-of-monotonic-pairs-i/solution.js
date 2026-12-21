/**
 * @param {number[]} nums
 * @return {number}
 */
var countOfPairs = function (nums) {
  const MOD = 1_000_000_007;
  const top = Math.max(...nums);
  // dp[j]: number of valid prefixes whose last arr1 value is j.
  let dp = Array.from({ length: top + 1 }, (_, j) => (j <= nums[0] ? 1 : 0));
  for (let i = 1; i < nums.length; i++) {
    const prefix = new Array(top + 1);
    let running = 0;
    for (let j = 0; j <= top; j++) {
      running = (running + dp[j]) % MOD;
      prefix[j] = running;
    }
    const d = Math.max(0, nums[i] - nums[i - 1]); // arr1 must rise by at least d
    const next = new Array(top + 1).fill(0);
    for (let j = d; j <= nums[i]; j++) next[j] = prefix[j - d];
    dp = next;
  }
  return dp.reduce((a, b) => (a + b) % MOD, 0);
};

module.exports = { countOfPairs };
