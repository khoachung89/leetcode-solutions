/**
 * @param {string} s
 * @return {number}
 */
var numPermsDISequence = function (s) {
  const MOD = 1000000007;
  const n = s.length;
  // dp[j]: ways for the first i+1 values with the last one j-th smallest among them
  let dp = [1];
  for (let i = 1; i <= n; i++) {
    const prefix = new Array(i + 1).fill(0); // prefix[j] = dp[0] + ... + dp[j-1]
    for (let j = 0; j < i; j++) prefix[j + 1] = (prefix[j] + dp[j]) % MOD;
    const next = new Array(i + 1).fill(0);
    for (let j = 0; j <= i; j++) {
      if (s[i - 1] === "I") next[j] = prefix[j]; // previous rank was below j
      else next[j] = (prefix[i] - prefix[j] + MOD) % MOD; // previous rank was j or above
    }
    dp = next;
  }
  return dp.reduce((a, b) => (a + b) % MOD, 0);
};

module.exports = { numPermsDISequence };
