/**
 * @param {number} n
 * @return {boolean}
 */
var isPowerOfThree = function (n) {
  // 3^19 = 1162261467 is the largest power of three that fits in a 32-bit int.
  // Since 3 is prime, its divisors are exactly the powers of three.
  return n > 0 && 1162261467 % n === 0;
};

module.exports = { isPowerOfThree };
