/**
 * @param {number} n
 * @param {number} m
 * @param {number} k
 * @return {number}
 */
var minSensors = function (n, m, k) {
  const side = 2 * k + 1; // one sensor covers a side x side square
  return Math.ceil(n / side) * Math.ceil(m / side);
};

module.exports = { minSensors };
