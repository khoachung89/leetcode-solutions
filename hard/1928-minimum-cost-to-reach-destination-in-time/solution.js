/**
 * @param {number} maxTime
 * @param {number[][]} edges
 * @param {number[]} passingFees
 * @return {number}
 */
var minCost = function (maxTime, edges, passingFees) {
  const n = passingFees.length;
  const INF = Infinity;
  // dp[t][v] = cheapest fee total to stand at city v after exactly t minutes.
  const dp = [];
  for (let t = 0; t <= maxTime; t++) dp.push(new Array(n).fill(INF));
  dp[0][0] = passingFees[0];
  for (let t = 1; t <= maxTime; t++) {
    const row = dp[t];
    for (const [x, y, w] of edges) {
      if (w > t) continue;
      const prev = dp[t - w];
      // Roads are two-way: relax both directions.
      if (prev[x] + passingFees[y] < row[y]) row[y] = prev[x] + passingFees[y];
      if (prev[y] + passingFees[x] < row[x]) row[x] = prev[y] + passingFees[x];
    }
  }
  let best = INF;
  for (let t = 0; t <= maxTime; t++) best = Math.min(best, dp[t][n - 1]);
  return best === INF ? -1 : best;
};

module.exports = { minCost };
