/**
 * @param {number} n
 * @return {number[]}
 */
var decimalRepresentation = function (n) {
  const parts = [];
  let place = 1;
  while (n > 0) {
    const digit = n % 10;
    if (digit !== 0) parts.push(digit * place);
    n = Math.floor(n / 10);
    place *= 10;
  }
  return parts.reverse();
};

module.exports = { decimalRepresentation };
