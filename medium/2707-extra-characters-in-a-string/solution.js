/**
 * @param {string} s
 * @param {string[]} dictionary
 * @return {number}
 */
var minExtraChar = function (s, dictionary) {
  const words = new Set(dictionary);
  const n = s.length;
  // dp[i] = fewest extra characters in the suffix s[i:]
  const dp = new Array(n + 1).fill(0);
  for (let i = n - 1; i >= 0; i--) {
    let best = dp[i + 1] + 1; // s[i] is left over
    for (let j = i + 1; j <= n; j++) {
      if (words.has(s.substring(i, j))) best = Math.min(best, dp[j]);
    }
    dp[i] = best;
  }
  return dp[0];
};

module.exports = { minExtraChar };
