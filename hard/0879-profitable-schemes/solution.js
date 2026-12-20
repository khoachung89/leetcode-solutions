/**
 * @param {number} n
 * @param {number} minProfit
 * @param {number[]} group
 * @param {number[]} profit
 * @return {number}
 */
var profitableSchemes = function (n, minProfit, group, profit) {
  const MOD = 1e9 + 7;
  // dp[m][p]: number of crime subsets using exactly m members whose profit, capped at
  // minProfit, is p. Capping merges every "already profitable enough" state into one column.
  const dp = Array.from({ length: n + 1 }, () => new Array(minProfit + 1).fill(0));
  dp[0][0] = 1;
  for (let c = 0; c < group.length; c++) {
    const g = group[c];
    const gain = profit[c];
    // 0/1 knapsack: walk members downwards so each crime is used at most once.
    for (let m = n; m >= g; m--) {
      const row = dp[m];
      const src = dp[m - g];
      for (let p = minProfit; p >= 0; p--) {
        if (src[p] === 0) continue;
        const q = Math.min(minProfit, p + gain);
        row[q] = (row[q] + src[p]) % MOD;
      }
    }
  }
  let total = 0;
  for (let m = 0; m <= n; m++) total = (total + dp[m][minProfit]) % MOD;
  return total;
};

module.exports = { profitableSchemes };
