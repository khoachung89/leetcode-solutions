/**
 * @param {number} x
 * @return {number}
 */
var reverse = function (x) {
  const MAX_DIV = 214748364; // INT_MAX = 2147483647 = MAX_DIV * 10 + 7
  const MIN_DIV = -214748364; // INT_MIN = -2147483648 = MIN_DIV * 10 - 8
  let result = 0;
  while (x !== 0) {
    const digit = x % 10; // keeps the sign of x
    x = Math.trunc(x / 10);
    // Check before appending the digit so we never leave the 32-bit range.
    if (result > MAX_DIV || (result === MAX_DIV && digit > 7)) return 0;
    if (result < MIN_DIV || (result === MIN_DIV && digit < -8)) return 0;
    result = result * 10 + digit;
  }
  return result;
};

module.exports = { reverse };
