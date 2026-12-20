/**
 * @param {number} n
 * @return {boolean}
 */
var canWinNim = function (n) {
  // Multiples of 4 are the losing positions: whatever you take (1-3), the
  // opponent takes the rest of 4 and hands you a multiple of 4 again.
  return n % 4 !== 0;
};

module.exports = { canWinNim };
