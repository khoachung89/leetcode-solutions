/**
 * @param {number} n
 * @param {number[][]} rides
 * @return {number}
 */
var maxTaxiEarnings = function (n, rides) {
  const ending = Array.from({ length: n + 1 }, () => []); // rides grouped by drop-off point
  for (const [start, end, tip] of rides) ending[end].push([start, end - start + tip]);
  const dp = new Array(n + 1).fill(0); // dp[p] = best earnings once the taxi has reached p
  for (let p = 1; p <= n; p++) {
    let best = dp[p - 1];
    for (const [start, gain] of ending[p]) best = Math.max(best, dp[start] + gain);
    dp[p] = best;
  }
  return dp[n];
};

module.exports = { maxTaxiEarnings };
