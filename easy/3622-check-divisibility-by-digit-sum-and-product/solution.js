/**
 * @param {number} n
 * @return {boolean}
 */
var checkDivisibility = function (n) {
  let s = 0, p = 1, x = n;
  while (x > 0) {
    const d = x % 10;
    s += d;
    p *= d;
    x = Math.floor(x / 10);
  }
  return n % (s + p) === 0;
};

module.exports = { checkDivisibility };
