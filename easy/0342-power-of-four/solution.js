/**
 * @param {number} n
 * @return {boolean}
 */
var isPowerOfFour = function (n) {
  // A power of four is a power of two (exactly one set bit)
  // whose single bit sits at an even position: 0x55555555 = ...0101.
  return n > 0 && (n & (n - 1)) === 0 && (n & 0x55555555) !== 0;
};

module.exports = { isPowerOfFour };
