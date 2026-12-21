/**
 * @param {number} n
 * @return {boolean}
 */
var consecutiveSetBits = function (n) {
  // bit i of n & (n >> 1) is set exactly when bits i and i + 1 of n are both set
  const pairs = n & (n >> 1);
  return pairs !== 0 && (pairs & (pairs - 1)) === 0; // exactly one such bit
};

module.exports = { consecutiveSetBits };
