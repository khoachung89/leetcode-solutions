/**
 * @param {number} num
 * @return {string}
 */
var intToRoman = function (num) {
  // Every symbol value, including the six subtractive pairs, largest first.
  const values = [1000, 900, 500, 400, 100, 90, 50, 40, 10, 9, 5, 4, 1];
  const symbols = ["M", "CM", "D", "CD", "C", "XC", "L", "XL", "X", "IX", "V", "IV", "I"];
  let result = "";
  for (let i = 0; i < values.length; i++) {
    // Take this symbol as many times as it fits.
    while (num >= values[i]) {
      result += symbols[i];
      num -= values[i];
    }
  }
  return result;
};

module.exports = { intToRoman };
