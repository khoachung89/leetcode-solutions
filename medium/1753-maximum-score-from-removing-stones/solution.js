/**
 * @param {number} a
 * @param {number} b
 * @param {number} c
 * @return {number}
 */
var maximumScore = function (a, b, c) {
  const [x, y, z] = [a, b, c].sort((p, q) => p - q);
  if (z >= x + y) return x + y;
  return Math.floor((x + y + z) / 2);
};

module.exports = { maximumScore };
