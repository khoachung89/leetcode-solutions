/**
 * @param {number} n
 * @param {number} s
 * @return {number}
 */
var largestInteger = function (n, s) {
  if (s > 9 * n) return -1;
  // Use all n digits and put as many 9s as possible at the front.
  let result = 0;
  for (let i = 0; i < n; i++) {
    const digit = Math.min(9, s);
    result = result * 10 + digit;
    s -= digit;
  }
  return result;
};

module.exports = { largestInteger };
