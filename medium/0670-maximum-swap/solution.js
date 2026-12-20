/**
 * @param {number} num
 * @return {number}
 */
var maximumSwap = function (num) {
  const digits = String(num).split("").map(Number);
  const last = new Array(10).fill(-1); // last position of each digit
  digits.forEach((d, i) => (last[d] = i));
  for (let i = 0; i < digits.length; i++) {
    // Find the largest digit bigger than digits[i] that appears later; take its last copy.
    for (let big = 9; big > digits[i]; big--) {
      const j = last[big];
      if (j > i) {
        [digits[i], digits[j]] = [digits[j], digits[i]];
        return Number(digits.join(""));
      }
    }
  }
  return num;
};

module.exports = { maximumSwap };
