/**
 * @param {string} text1
 * @param {string} text2
 * @return {number}
 */
var longestCommonSubsequence = function (text1, text2) {
  if (text2.length > text1.length) [text1, text2] = [text2, text1];
  const n = text2.length;
  const dp = new Array(n + 1).fill(0);
  for (const ch of text1) {
    let diag = 0;
    for (let j = 1; j <= n; j++) {
      const above = dp[j];
      if (ch === text2[j - 1]) dp[j] = diag + 1;
      else if (dp[j - 1] > dp[j]) dp[j] = dp[j - 1];
      diag = above;
    }
  }
  return dp[n];
};

module.exports = { longestCommonSubsequence };
