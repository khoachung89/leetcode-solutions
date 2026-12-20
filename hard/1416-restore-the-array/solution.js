/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var numberOfArrays = function (s, k) {
  const MOD = 1000000007;
  const n = s.length;
  const dp = new Array(n + 1).fill(0); // dp[i] = ways to split the suffix s[i:]
  dp[n] = 1;
  for (let i = n - 1; i >= 0; i--) {
    if (s[i] === "0") continue; // no number may start with a leading zero
    let num = 0;
    let total = 0;
    for (let j = i; j < n; j++) {
      num = num * 10 + (s.charCodeAt(j) - 48);
      if (num > k) break; // longer pieces only grow
      total = (total + dp[j + 1]) % MOD;
    }
    dp[i] = total;
  }
  return dp[0];
};

module.exports = { numberOfArrays };
