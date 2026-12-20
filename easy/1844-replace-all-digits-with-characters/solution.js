/**
 * @param {string} s
 * @return {string}
 */
var replaceDigits = function (s) {
  const chars = s.split("");
  for (let i = 1; i < chars.length; i += 2) {
    // shift the letter before it by the digit
    chars[i] = String.fromCharCode(chars[i - 1].charCodeAt(0) + Number(chars[i]));
  }
  return chars.join("");
};

module.exports = { replaceDigits };
