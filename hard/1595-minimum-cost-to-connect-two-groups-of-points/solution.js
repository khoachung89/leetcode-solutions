/**
 * @param {number[][]} cost
 * @return {number}
 */
var connectTwoGroups = function (cost) {
  const m = cost.length, n = cost[0].length, full = 1 << n;
  // cheapest edge into each point of the second group
  const minCol = [];
  for (let j = 0; j < n; j++) {
    let best = Infinity;
    for (let i = 0; i < m; i++) best = Math.min(best, cost[i][j]);
    minCol.push(best);
  }
  // dp[mask]: each processed row joined to one column; mask = columns reached
  let dp = new Array(full).fill(Infinity);
  dp[0] = 0;
  for (let i = 0; i < m; i++) {
    const nxt = new Array(full).fill(Infinity);
    for (let mask = 0; mask < full; mask++) {
      if (dp[mask] === Infinity) continue;
      for (let j = 0; j < n; j++) {
        const nm = mask | (1 << j);
        const val = dp[mask] + cost[i][j];
        if (val < nxt[nm]) nxt[nm] = val;
      }
    }
    dp = nxt;
  }
  let ans = Infinity;
  for (let mask = 0; mask < full; mask++) {
    if (dp[mask] === Infinity) continue;
    let extra = 0; // columns no row reached use their cheapest row
    for (let j = 0; j < n; j++) if (!((mask >> j) & 1)) extra += minCol[j];
    ans = Math.min(ans, dp[mask] + extra);
  }
  return ans;
};

module.exports = { connectTwoGroups };
