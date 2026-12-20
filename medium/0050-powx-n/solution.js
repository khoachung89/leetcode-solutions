/**
 * @param {number} x
 * @param {number} n
 * @return {number}
 */
var myPow = function (x, n) {
  if (n < 0) {
    // x^-n = (1/x)^n; JS numbers hold 2^31 exactly, so -n is safe
    x = 1 / x;
    n = -n;
  }
  let result = 1;
  while (n > 0) {
    if (n % 2 === 1) result *= x; // this bit of n is set: include the current power of x
    x *= x; // x, x^2, x^4, x^8, ...
    n = Math.floor(n / 2); // not n >> 1: that breaks for n = 2^31
  }
  return result;
};

module.exports = { myPow };
