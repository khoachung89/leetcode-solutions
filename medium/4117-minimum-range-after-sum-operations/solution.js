/**
 * @param {number} a
 * @param {number} b
 * @param {number} c
 * @return {number}
 */
var minRange = function (a, b, c) {
  const [x, y, z] = [a, b, c].sort((p, q) => p - q);
  return Math.min(z - x, y);
};

module.exports = { minRange };
