/**
 * @param {number[]} prices
 * @return {number}
 */
var maxProfit = function (prices) {
  // Best profit at the end of the current day, by the state we end the day in:
  let hold = -prices[0]; // holding a share
  let sold = 0; // just sold today (tomorrow is a cooldown)
  let rest = 0; // no share and free to buy tomorrow
  for (const p of prices) {
    const prevSold = sold;
    sold = hold + p;
    hold = Math.max(hold, rest - p); // buy only from a free (rest) state
    rest = Math.max(rest, prevSold);
  }
  return Math.max(sold, rest);
};

module.exports = { maxProfit };
