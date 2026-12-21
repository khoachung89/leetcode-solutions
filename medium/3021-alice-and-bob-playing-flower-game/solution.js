/**
 * @param {number} n
 * @param {number} m
 * @return {number}
 */
var flowerGame = function (n, m) {
  // Alice wins exactly when x + y is odd; that holds for half of all pairs, rounded down.
  return Math.floor((n * m) / 2);
};

module.exports = { flowerGame };
