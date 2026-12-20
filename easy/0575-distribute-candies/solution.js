/**
 * @param {number[]} candyType
 * @return {number}
 */
var distributeCandies = function (candyType) {
  // She may eat n / 2 candies, and can never get more kinds than exist.
  return Math.min(new Set(candyType).size, candyType.length >> 1);
};

module.exports = { distributeCandies };
