/**
 * @param {number} low
 * @param {number} high
 * @param {number} zero
 * @param {number} one
 * @return {number}
 */
var countGoodStrings = function (low, high, zero, one) {
  const MOD = 1_000_000_007;
  // dp[L]: number of strings of length exactly L. The last block is either
  // `zero` zeros or `one` ones, so dp[L] = dp[L - zero] + dp[L - one].
  const dp = new Array(high + 1).fill(0);
  dp[0] = 1;
  let total = 0;
  for (let len = 1; len <= high; len++) {
    let ways = 0;
    if (len >= zero) ways += dp[len - zero];
    if (len >= one) ways += dp[len - one];
    dp[len] = ways % MOD;
    if (len >= low) total = (total + dp[len]) % MOD;
  }
  return total;
};

module.exports = { countGoodStrings };
