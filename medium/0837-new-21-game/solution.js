/**
 * @param {number} n
 * @param {number} k
 * @param {number} maxPts
 * @return {number}
 */
var new21Game = function (n, k, maxPts) {
  // Every final score is below k + maxPts; if all of them are <= n the answer is 1.
  if (k === 0 || n >= k - 1 + maxPts) return 1.0;
  // dp[i] = probability that the score is ever exactly i.
  const dp = new Array(n + 1).fill(0);
  dp[0] = 1.0;
  let window = 1.0; // sum of dp[j] for the scores j < k that can reach i in one draw
  let result = 0.0;
  for (let i = 1; i <= n; i++) {
    dp[i] = window / maxPts;
    if (i < k) window += dp[i]; // still drawing from i
    else result += dp[i]; // stopped at i, which is <= n
    if (i - maxPts >= 0 && i - maxPts < k) window -= dp[i - maxPts]; // too far to reach i + 1
  }
  return result;
};

module.exports = { new21Game };
