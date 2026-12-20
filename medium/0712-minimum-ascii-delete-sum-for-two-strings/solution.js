/**
 * @param {string} s1
 * @param {string} s2
 * @return {number}
 */
var minimumDeleteSum = function (s1, s2) {
  const n = s2.length;
  // dp[j]: cheapest cost to make the current prefix of s1 and s2[:j] equal
  const dp = new Array(n + 1).fill(0);
  for (let j = 1; j <= n; j++) dp[j] = dp[j - 1] + s2.charCodeAt(j - 1); // empty s1 prefix
  for (let i = 0; i < s1.length; i++) {
    const ca = s1.charCodeAt(i);
    let diag = dp[0]; // old dp[j - 1] (row above, column to the left)
    dp[0] += ca; // empty s2 prefix: delete all of this s1 prefix
    for (let j = 1; j <= n; j++) {
      const up = dp[j];
      const cb = s2.charCodeAt(j - 1);
      dp[j] = ca === cb ? diag : Math.min(up + ca, dp[j - 1] + cb); // keep a match for free
      diag = up;
    }
  }
  return dp[n];
};

module.exports = { minimumDeleteSum };
