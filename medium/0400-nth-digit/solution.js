/**
 * @param {number} n
 * @return {number}
 */
var findNthDigit = function (n) {
  let length = 1, count = 9, start = 1;
  // Skip whole blocks of numbers with the same digit count.
  while (n > length * count) {
    n -= length * count;
    length++;
    count *= 10;
    start *= 10;
  }
  const number = start + Math.floor((n - 1) / length);
  return Number(String(number)[(n - 1) % length]);
};

module.exports = { findNthDigit };
