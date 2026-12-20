/**
 * @param {number} columnNumber
 * @return {string}
 */
var convertToTitle = function (columnNumber) {
  const letters = [];
  let n = columnNumber;
  while (n > 0) {
    n -= 1; // shift to a 0-based digit so 'Z' maps to 25, not 0
    letters.push(String.fromCharCode(65 + (n % 26)));
    n = Math.floor(n / 26);
  }
  return letters.reverse().join("");
};

module.exports = { convertToTitle };
