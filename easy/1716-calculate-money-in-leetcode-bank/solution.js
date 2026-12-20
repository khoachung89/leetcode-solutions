/**
 * @param {number} n
 * @return {number}
 */
var totalMoney = function (n) {
  const weeks = Math.floor(n / 7);
  const days = n % 7;
  // Week k (0-based) pays 28 + 7k in total; the partial week starts at weeks + 1.
  const full = 28 * weeks + (7 * weeks * (weeks - 1)) / 2;
  const partial = days * (weeks + 1) + (days * (days - 1)) / 2;
  return full + partial;
};

module.exports = { totalMoney };
