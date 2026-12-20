/**
 * @param {string} word1
 * @param {string} word2
 * @return {number}
 */
var minDistance = function (word1, word2) {
  // Keep the longest common subsequence; delete everything else.
  const m = word1.length, n = word2.length;
  const dp = new Array(n + 1).fill(0); // dp[j] = LCS of word1[:i] and word2[:j]
  for (let i = 1; i <= m; i++) {
    let diag = 0; // dp[i-1][j-1]
    for (let j = 1; j <= n; j++) {
      const up = dp[j]; // dp[i-1][j]
      dp[j] = word1[i - 1] === word2[j - 1] ? diag + 1 : Math.max(up, dp[j - 1]);
      diag = up;
    }
  }
  return m + n - 2 * dp[n];
};

module.exports = { minDistance };
