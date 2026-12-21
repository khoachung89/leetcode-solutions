/**
 * @param {number} n
 * @param {number[][]} offers
 * @return {number}
 */
var maximizeTheProfit = function (n, offers) {
  const byEnd = Array.from({ length: n }, () => []);
  for (const [start, end, gold] of offers) byEnd[end].push([start, gold]);
  // dp[i]: best gold using only houses 0..i-1.
  const dp = new Array(n + 1).fill(0);
  for (let i = 0; i < n; i++) {
    let best = dp[i]; // house i stays unsold
    for (const [start, gold] of byEnd[i]) best = Math.max(best, dp[start] + gold);
    dp[i + 1] = best;
  }
  return dp[n];
};

module.exports = { maximizeTheProfit };
