/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var palindromePartition = function (s, k) {
  const n = s.length;
  // cost[i][j] = letters to change so that s[i..j] reads the same both ways.
  const cost = Array.from({ length: n }, () => new Array(n).fill(0));
  for (let len = 2; len <= n; len++) {
    for (let i = 0; i + len - 1 < n; i++) {
      const j = i + len - 1;
      const inner = len > 2 ? cost[i + 1][j - 1] : 0;
      cost[i][j] = inner + (s[i] !== s[j] ? 1 : 0);
    }
  }
  // dp[j] = fewest changes to cut the first j letters into the current number of parts.
  let dp = new Array(n + 1).fill(Infinity);
  for (let j = 1; j <= n; j++) dp[j] = cost[0][j - 1];
  for (let parts = 2; parts <= k; parts++) {
    const nxt = new Array(n + 1).fill(Infinity);
    for (let j = parts; j <= n; j++) {
      // The last part is s[i..j-1]; the first i letters hold parts - 1 parts.
      for (let i = parts - 1; i < j; i++) {
        const cand = dp[i] + cost[i][j - 1];
        if (cand < nxt[j]) nxt[j] = cand;
      }
    }
    dp = nxt;
  }
  return dp[n];
};

module.exports = { palindromePartition };
