/**
 * @param {number} k
 * @param {number[]} prices
 * @return {number}
 */
var maxProfit = function (k, prices) {
  const n = prices.length;
  if (n < 2 || k === 0) return 0;
  // With at least n/2 trades allowed, the limit never binds:
  // take every price rise.
  if (2 * k >= n) {
    let total = 0;
    for (let i = 1; i < n; i++) total += Math.max(0, prices[i] - prices[i - 1]);
    return total;
  }
  // buy[j] / sell[j]: best cash after the j-th buy / j-th sell (j = 1..k).
  const buy = new Array(k + 1).fill(-prices[0]);
  const sell = new Array(k + 1).fill(0);
  for (let i = 1; i < n; i++) {
    const p = prices[i];
    for (let j = 1; j <= k; j++) {
      buy[j] = Math.max(buy[j], sell[j - 1] - p);
      sell[j] = Math.max(sell[j], buy[j] + p);
    }
  }
  return sell[k];
};

module.exports = { maxProfit };
