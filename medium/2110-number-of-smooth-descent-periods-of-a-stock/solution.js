/**
 * @param {number[]} prices
 * @return {number}
 */
var getDescentPeriods = function (prices) {
  let total = 0;
  let run = 0; // length of the smooth descent ending at the current day
  for (let i = 0; i < prices.length; i++) {
    run = i > 0 && prices[i - 1] - prices[i] === 1 ? run + 1 : 1;
    total += run; // one new period for each start inside the current run
  }
  return total;
};

module.exports = { getDescentPeriods };
