/**
 * @param {number} n - an unsigned 32-bit integer
 * @return {number} - an unsigned 32-bit integer
 */
var reverseBits = function (n) {
  let result = 0;
  for (let i = 0; i < 32; i++) {
    // JS bit operators work on signed 32-bit values; ">>> 0" turns the result back to unsigned.
    result = ((result << 1) | (n & 1)) >>> 0;
    n >>>= 1;
  }
  return result;
};

module.exports = { reverseBits };
