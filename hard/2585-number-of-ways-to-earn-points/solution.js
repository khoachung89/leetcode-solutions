/**
 * @param {number} target
 * @param {number[][]} types
 * @return {number}
 */
var waysToReachTarget = function (target, types) {
  const MOD = 1_000_000_007;
  // dp[s] = ways to score exactly s using the types processed so far.
  const dp = new Array(target + 1).fill(0);
  dp[0] = 1;
  for (const [count, marks] of types) {
    // Go from high to low so dp[s - c * marks] still holds the previous types' value.
    for (let s = target; s > 0; s--) {
      let total = dp[s];
      for (let c = 1; c <= count && c * marks <= s; c++) total += dp[s - c * marks];
      dp[s] = total % MOD;
    }
  }
  return dp[target];
};

module.exports = { waysToReachTarget };
