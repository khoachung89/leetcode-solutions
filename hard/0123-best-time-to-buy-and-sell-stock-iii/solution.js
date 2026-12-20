/**
 * @param {number[]} prices
 * @return {number}
 */
var maxProfit = function (prices) {
  // Best cash balance after each of the four actions, in order:
  // first buy, first sell, second buy, second sell.
  let buy1 = -prices[0];
  let buy2 = -prices[0];
  let sell1 = 0;
  let sell2 = 0;
  for (let i = 1; i < prices.length; i++) {
    const p = prices[i];
    buy1 = Math.max(buy1, -p); // first purchase at the cheapest price so far
    sell1 = Math.max(sell1, buy1 + p); // close the first trade today
    buy2 = Math.max(buy2, sell1 - p); // reinvest the first profit
    sell2 = Math.max(sell2, buy2 + p); // close the second trade today
  }
  return sell2;
};

module.exports = { maxProfit };
