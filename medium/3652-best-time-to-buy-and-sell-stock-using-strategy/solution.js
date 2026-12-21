/**
 * @param {number[]} prices
 * @param {number[]} strategy
 * @param {number} k
 * @return {number}
 */
var maxProfit = function (prices, strategy, k) {
  const n = prices.length;
  // pp: prefix sums of prices, ps: prefix sums of strategy[i] * prices[i]
  const pp = new Array(n + 1).fill(0);
  const ps = new Array(n + 1).fill(0);
  for (let i = 0; i < n; i++) {
    pp[i + 1] = pp[i] + prices[i];
    ps[i + 1] = ps[i] + strategy[i] * prices[i];
  }
  const half = k / 2;
  let best = 0; // gain of the best window; 0 means "do not modify"
  for (let l = 0; l + k <= n; l++) {
    const r = l + k;
    const gain = pp[r] - pp[l + half] - (ps[r] - ps[l]);
    if (gain > best) best = gain;
  }
  return ps[n] + best;
};

module.exports = { maxProfit };
