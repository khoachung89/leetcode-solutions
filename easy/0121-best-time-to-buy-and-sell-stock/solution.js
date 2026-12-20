/**
 * @param {number[]} prices
 * @return {number}
 */
var maxProfit = function (prices) {
  let lowest = prices[0]; // cheapest buying price seen so far
  let best = 0; // doing nothing earns 0
  for (const price of prices) {
    lowest = Math.min(lowest, price);
    best = Math.max(best, price - lowest); // sell today, bought at the cheapest earlier day
  }
  return best;
};

module.exports = { maxProfit };
