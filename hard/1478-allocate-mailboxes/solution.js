/**
 * @param {number[]} houses
 * @param {number} k
 * @return {number}
 */
var minDistance = function (houses, k) {
  const h = houses.slice().sort((a, b) => a - b);
  const n = h.length;
  // cost[i][j]: one mailbox at the median of h[i..j]; peel the outer pair each time
  const cost = Array.from({ length: n }, () => new Array(n).fill(0));
  for (let len = 2; len <= n; len++) {
    for (let i = 0; i + len - 1 < n; i++) {
      const j = i + len - 1;
      cost[i][j] = (i + 1 <= j - 1 ? cost[i + 1][j - 1] : 0) + h[j] - h[i];
    }
  }
  // dp[m][i]: best total for the first i houses using m mailboxes
  const dp = Array.from({ length: k + 1 }, () => new Array(n + 1).fill(Infinity));
  dp[0][0] = 0;
  for (let m = 1; m <= k; m++) {
    for (let i = 1; i <= n; i++) {
      for (let s = m - 1; s < i; s++) {
        // last group is h[s..i-1]
        if (dp[m - 1][s] < Infinity) dp[m][i] = Math.min(dp[m][i], dp[m - 1][s] + cost[s][i - 1]);
      }
    }
  }
  return dp[k][n];
};

module.exports = { minDistance };
