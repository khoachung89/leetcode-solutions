/**
 * @param {number} num
 * @return {number}
 */
var largestInteger = function (num) {
  const digits = String(num).split("").map(Number);
  // Digits of one parity can be freely rearranged among that parity's positions,
  // so give each parity its own digits in descending order.
  const evens = digits.filter((d) => d % 2 === 0).sort((a, b) => b - a);
  const odds = digits.filter((d) => d % 2 === 1).sort((a, b) => b - a);
  let ei = 0;
  let oi = 0;
  let result = 0;
  for (const d of digits) {
    const v = d % 2 === 0 ? evens[ei++] : odds[oi++];
    result = result * 10 + v;
  }
  return result;
};

module.exports = { largestInteger };
