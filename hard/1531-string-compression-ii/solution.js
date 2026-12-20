/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var getLengthOfOptimalCompression = function (s, k) {
  const n = s.length;
  const runLen = (c) => (c === 1 ? 1 : c < 10 ? 2 : c < 100 ? 3 : 4);
  // dp[i][r] = shortest encoding of s[i:] when up to r deletions remain.
  const dp = Array.from({ length: n + 1 }, () => new Array(k + 1).fill(Infinity));
  for (let r = 0; r <= k; r++) dp[n][r] = 0;
  for (let i = n - 1; i >= 0; i--) {
    for (let r = 0; r <= k; r++) {
      let best = r > 0 ? dp[i + 1][r - 1] : Infinity; // delete s[i]
      let same = 0;
      let deleted = 0;
      for (let j = i; j < n; j++) {
        if (s[j] === s[i]) same++;
        else if (++deleted > r) break;
        best = Math.min(best, runLen(same) + dp[j + 1][r - deleted]);
      }
      dp[i][r] = best;
    }
  }
  return dp[0][k];
};

module.exports = { getLengthOfOptimalCompression };
