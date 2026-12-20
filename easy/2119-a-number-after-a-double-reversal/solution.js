/**
 * @param {number} num
 * @return {boolean}
 */
var isSameAfterReversals = function (num) {
  // Only trailing zeros are lost by a reversal; 0 itself has none to lose.
  return num === 0 || num % 10 !== 0;
};

module.exports = { isSameAfterReversals };
