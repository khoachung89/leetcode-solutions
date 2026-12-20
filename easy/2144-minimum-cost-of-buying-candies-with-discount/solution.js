/**
 * @param {number[]} cost
 * @return {number}
 */
var minimumCost = function (cost) {
  const prices = [...cost].sort((a, b) => b - a);
  let total = 0;
  // In each group of three (most expensive first) the third one is free.
  for (let i = 0; i < prices.length; i++) {
    if (i % 3 !== 2) total += prices[i];
  }
  return total;
};

module.exports = { minimumCost };
