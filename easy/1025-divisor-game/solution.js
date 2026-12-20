/**
 * @param {number} n
 * @return {boolean}
 */
var divisorGame = function (n) {
  // Even n: take 1 and hand over an odd number. Every divisor of an odd number
  // is odd, so the opponent always hands back an even number, until they get 1.
  return n % 2 === 0;
};

module.exports = { divisorGame };
