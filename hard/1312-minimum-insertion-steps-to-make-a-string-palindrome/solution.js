/**
 * @param {string} s
 * @return {number}
 */
var minInsertions = function (s) {
  // dp[j] (for the current i) = fewest insertions that make s[i..j] a palindrome.
  const n = s.length;
  const dp = new Array(n).fill(0);
  for (let i = n - 2; i >= 0; i--) {
    let prevDiag = 0; // dp[i+1][j-1] from the row below
    for (let j = i + 1; j < n; j++) {
      const below = dp[j]; // dp[i+1][j]
      if (s[i] === s[j]) dp[j] = prevDiag;
      else dp[j] = 1 + Math.min(below, dp[j - 1]); // dp[j-1] is already dp[i][j-1]
      prevDiag = below;
    }
  }
  return n ? dp[n - 1] : 0;
};

module.exports = { minInsertions };
