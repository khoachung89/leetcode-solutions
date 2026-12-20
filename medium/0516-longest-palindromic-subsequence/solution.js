/**
 * @param {string} s
 * @return {number}
 */
var longestPalindromeSubseq = function (s) {
  const n = s.length;
  // dp[j] = LPS length of s[i..j] for the current i (row i of the 2D table).
  const dp = new Array(n).fill(0);
  for (let i = n - 1; i >= 0; i--) {
    dp[i] = 1;
    let prev = 0; // value of s[i+1..j-1] from the previous row
    for (let j = i + 1; j < n; j++) {
      const old = dp[j]; // s[i+1..j]
      if (s[i] === s[j]) dp[j] = prev + 2;
      else dp[j] = Math.max(dp[j], dp[j - 1]);
      prev = old;
    }
  }
  return dp[n - 1];
};

module.exports = { longestPalindromeSubseq };
