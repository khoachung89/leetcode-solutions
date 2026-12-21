/**
 * @param {number} n
 * @param {number} s
 * @param {number} m
 * @return {number}
 */
var maximumValue = function (n, s, m) {
  if (n === 1) return s;
  // Start upwards and alternate +m, -1, +m, -1, ...: the top comes right after the last +m.
  const ups = Math.floor(n / 2); // ceil((n - 1) / 2) rising moves among the n - 1 moves
  return s + ups * m - (ups - 1); // at most about 5e13, exact in a double
};

module.exports = { maximumValue };
