/**
 * @param {number} n
 * @return {number}
 */
var alternateDigitSum = function (n) {
  let total = 0, sign = 1;
  // read digits from the right; the leftmost one must end up positive
  while (n > 0) {
    total += sign * (n % 10);
    sign = -sign;
    n = Math.floor(n / 10);
  }
  // after the loop, sign is the opposite of the leftmost digit's sign
  return sign === 1 ? -total : total;
};

module.exports = { alternateDigitSum };
