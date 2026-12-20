/**
 * @param {number[]} prices
 * @param {number} fee
 * @return {number}
 */
var maxProfit = function (prices, fee) {
  let cash = 0; // best profit so far while holding no share
  let hold = -prices[0]; // best profit so far while holding one share
  for (let i = 1; i < prices.length; i++) {
    cash = Math.max(cash, hold + prices[i] - fee); // rest, or sell today and pay the fee
    hold = Math.max(hold, cash - prices[i]); // rest, or buy today
  }
  return cash;
};

module.exports = { maxProfit };
