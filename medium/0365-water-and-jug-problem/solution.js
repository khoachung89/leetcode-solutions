/**
 * @param {number} x
 * @param {number} y
 * @param {number} target
 * @return {boolean}
 */
var canMeasureWater = function (x, y, target) {
  // Every reachable total is a multiple of gcd(x, y) that fits in both jugs.
  if (target > x + y) return false;
  let a = x;
  let b = y;
  while (b !== 0) [a, b] = [b, a % b];
  return target % a === 0;
};

module.exports = { canMeasureWater };
