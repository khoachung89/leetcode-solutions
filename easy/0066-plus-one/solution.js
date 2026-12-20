/**
 * @param {number[]} digits
 * @return {number[]}
 */
var plusOne = function (digits) {
  for (let i = digits.length - 1; i >= 0; i--) {
    if (digits[i] < 9) {
      digits[i]++; // no carry: done
      return digits;
    }
    digits[i] = 0; // 9 + 1 = 10: write 0, carry on to the left
  }
  // Every digit was 9, e.g. 999 -> 1000.
  return [1, ...digits];
};

module.exports = { plusOne };
