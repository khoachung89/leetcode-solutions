/**
 * @param {number} x
 * @param {number} y
 * @return {number}
 */
var hammingDistance = function (x, y) {
  // Bits that differ are exactly the 1 bits of x XOR y; count them, clearing the lowest each time.
  let z = x ^ y;
  let count = 0;
  while (z !== 0) {
    z &= z - 1;
    count++;
  }
  return count;
};

module.exports = { hammingDistance };
