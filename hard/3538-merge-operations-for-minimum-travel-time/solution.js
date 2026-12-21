/**
 * @param {number} l
 * @param {number} n
 * @param {number} k
 * @param {number[]} position
 * @param {number[]} time
 * @return {number}
 */
var minTravelTime = function (l, n, k, position, time) {
  const pre = new Array(n + 1).fill(0); // pre[i] = time[0] + ... + time[i - 1]
  for (let i = 0; i < n; i++) pre[i + 1] = pre[i] + time[i];
  // dp[j][p][c]: last kept sign j, kept sign before it p (none = index n), c signs removed.
  const dp = Array.from({ length: n }, () =>
    Array.from({ length: n + 1 }, () => new Array(k + 1).fill(Infinity))
  );
  dp[0][n][0] = 0;
  for (let j = 0; j < n - 1; j++) {
    for (let p = 0; p <= n; p++) {
      if (p >= j && p !== n) continue;
      const start = p === n ? 0 : p + 1;
      const rate = pre[j + 1] - pre[start]; // time of sign j after the merges
      for (let c = 0; c <= k; c++) {
        const cur = dp[j][p][c];
        if (cur === Infinity) continue;
        for (let q = j + 1; q < Math.min(n, j + 2 + k - c); q++) {
          const nc = c + q - j - 1;
          const val = cur + (position[q] - position[j]) * rate;
          if (val < dp[q][j][nc]) dp[q][j][nc] = val;
        }
      }
    }
  }
  let ans = Infinity;
  for (let p = 0; p <= n; p++) ans = Math.min(ans, dp[n - 1][p][k]);
  return ans;
};

module.exports = { minTravelTime };
