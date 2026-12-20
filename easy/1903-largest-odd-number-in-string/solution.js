/**
 * @param {string} num
 * @return {string}
 */
var largestOddNumber = function (num) {
  // The longest prefix that ends in an odd digit is the answer.
  for (let i = num.length - 1; i >= 0; i--) {
    if ((num.charCodeAt(i) - 48) % 2 === 1) return num.slice(0, i + 1);
  }
  return "";
};

module.exports = { largestOddNumber };
