const INT_MIN = -(2 ** 31);
const INT_MAX = 2 ** 31 - 1;
const HALF_MIN = INT_MIN / 2;

/**
 * @param {number} dividend
 * @param {number} divisor
 * @return {number}
 */
var divide = function (dividend, divisor) {
  if (dividend === INT_MIN && divisor === -1) return INT_MAX; // the only overflowing result
  const negative = dividend < 0 !== divisor < 0;
  // work with negative values: -2^31 has no positive counterpart in 32 bits
  let a = dividend < 0 ? dividend : -dividend;
  const b = divisor < 0 ? divisor : -divisor;
  let q = 0; // quotient, kept negative as well
  while (a <= b) {
    let d = b; // d = b * |m|
    let m = -1;
    while (d >= HALF_MIN && d + d >= a) {
      d += d;
      m += m;
    }
    a -= d;
    q += m;
  }
  return negative ? q : -q;
};

module.exports = { divide };
