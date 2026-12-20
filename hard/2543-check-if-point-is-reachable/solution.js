/**
 * @param {number} targetX
 * @param {number} targetY
 * @return {boolean}
 */
var isReachable = function (targetX, targetY) {
  let a = targetX, b = targetY;
  while (b !== 0) [a, b] = [b, a % b];
  // reachable exactly when the gcd is a power of two
  return (a & (a - 1)) === 0;
};

module.exports = { isReachable };
