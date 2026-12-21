/**
 * @param {number} x
 * @param {number} y
 * @param {number} z
 * @return {number}
 */
var findClosest = function (x, y, z) {
  const d1 = Math.abs(x - z), d2 = Math.abs(y - z);
  if (d1 === d2) return 0;
  return d1 < d2 ? 1 : 2;
};

module.exports = { findClosest };
