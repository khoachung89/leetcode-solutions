/**
 * @param {number} num
 * @return {number}
 */
var smallestNumber = function (num) {
  if (num < 0) {
    // Negative: the largest magnitude gives the smallest value.
    const digits = String(-num).split("").sort().reverse();
    return -Number(digits.join(""));
  }
  const digits = String(num).split("").sort();
  // Move the first non-zero digit to the front (if any) to avoid a leading zero.
  const i = digits.findIndex((d) => d !== "0");
  if (i > 0) [digits[0], digits[i]] = [digits[i], digits[0]];
  return Number(digits.join(""));
};

module.exports = { smallestNumber };
