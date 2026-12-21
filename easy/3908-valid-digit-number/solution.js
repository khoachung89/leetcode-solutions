/**
 * @param {number} n
 * @param {number} x
 * @return {boolean}
 */
var validDigit = function (n, x) {
  const s = String(n);
  const d = String(x);
  return s.includes(d) && s[0] !== d;
};

module.exports = { validDigit };
