/**
 * @param {number} amount
 * @param {number[]} coins
 * @return {number}
 */
var change = function (amount, coins) {
  // dp[a] = number of combinations that make amount a with the coins seen so far.
  const dp = new Array(amount + 1).fill(0);
  dp[0] = 1;
  for (const c of coins) {
    // coins in the outer loop: each combination is counted once
    for (let a = c; a <= amount; a++) {
      // Wrap like a 32-bit int: unused intermediate amounts may overflow,
      // but the final answer fits, and the wrapped sum stays exact modulo 2^32.
      dp[a] = (dp[a] + dp[a - c]) | 0;
    }
  }
  return dp[amount];
};

module.exports = { change };
