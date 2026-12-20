/**
 * @param {number} n
 * @return {number[]}
 */
var evenOddBit = function (n) {
  const counts = [0, 0];
  for (let i = 0; n > 0; i++, n >>= 1) {
    counts[i & 1] += n & 1;
  }
  return counts;
};

module.exports = { evenOddBit };
