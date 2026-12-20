/**
 * @param {number[]} prices
 * @param {number} money
 * @return {number}
 */
var buyChoco = function (prices, money) {
  // Track the two cheapest prices in one pass.
  let first = Infinity;
  let second = Infinity;
  for (const p of prices) {
    if (p < first) {
      second = first;
      first = p;
    } else if (p < second) {
      second = p;
    }
  }
  const cost = first + second;
  return cost <= money ? money - cost : money;
};

module.exports = { buyChoco };
