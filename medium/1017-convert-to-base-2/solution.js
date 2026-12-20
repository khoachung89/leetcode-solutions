/**
 * @param {number} n
 * @return {string}
 */
var baseNeg2 = function (n) {
  if (n === 0) return "0";
  const bits = [];
  while (n !== 0) {
    const bit = n & 1; // remainder 0 or 1, the same for base 2 and base -2
    bits.push(bit);
    n = (n - bit) / -2; // exact division, no rounding needed
  }
  return bits.reverse().join("");
};

module.exports = { baseNeg2 };
