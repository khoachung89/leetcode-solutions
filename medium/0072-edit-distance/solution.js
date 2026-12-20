/**
 * @param {string} word1
 * @param {string} word2
 * @return {number}
 */
var minDistance = function (word1, word2) {
  const m = word1.length;
  const n = word2.length;
  // dp[j] = edits to turn the current prefix of word1 into word2[0..j).
  const dp = Array.from({ length: n + 1 }, (_, j) => j); // empty prefix: insert j characters
  for (let i = 1; i <= m; i++) {
    let diag = dp[0]; // dp[i-1][j-1]
    dp[0] = i; // delete all i characters
    for (let j = 1; j <= n; j++) {
      const up = dp[j]; // dp[i-1][j]
      if (word1[i - 1] === word2[j - 1]) {
        dp[j] = diag; // last characters match: no edit needed
      } else {
        // replace (diag), delete from word1 (up), insert into word1 (left)
        dp[j] = 1 + Math.min(diag, up, dp[j - 1]);
      }
      diag = up;
    }
  }
  return dp[n];
};

module.exports = { minDistance };
