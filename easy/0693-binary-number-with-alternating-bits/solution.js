/**
 * @param {number} n
 * @return {boolean}
 */
var hasAlternatingBits = function (n) {
  // Alternating bits: n XOR (n >> 1) is all ones, like 0b111.
  const x = n ^ (n >> 1);
  // A run of ones plus one is a single power of two, so it shares no bit with x.
  // (For x = 2^31 - 1, x + 1 = 2^31 becomes -2^31 in a 32-bit AND, still disjoint.)
  return (x & (x + 1)) === 0;
};

module.exports = { hasAlternatingBits };
