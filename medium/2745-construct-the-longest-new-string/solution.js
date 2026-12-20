/**
 * @param {number} x
 * @param {number} y
 * @param {number} z
 * @return {number}
 */
var longestString = function (x, y, z) {
  // "AA" and "BB" must alternate; "AB" blocks all fit together.
  const pairs = 2 * Math.min(x, y) + (x !== y ? 1 : 0);
  return 2 * (pairs + z);
};

module.exports = { longestString };
