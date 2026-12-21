/**
 * @param {number} n
 * @return {number}
 */
var minCost = function (n) {
  // Every split a * b separates a * b pairs of units; each pair is separated once.
  return (n * (n - 1)) / 2;
};

module.exports = { minCost };
