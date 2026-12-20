/**
 * @param {number} n
 * @return {number}
 */
var countNumbersWithUniqueDigits = function (n) {
  let total = 1; // the number 0
  let count = 9; // 1-digit numbers 1..9
  for (let length = 1; length <= n; length++) {
    total += count;
    // The next digit can be any of the 10 - length digits not used yet.
    count *= 10 - length;
  }
  return total;
};

module.exports = { countNumbersWithUniqueDigits };
