/**
 * @param {string} columnTitle
 * @return {number}
 */
var titleToNumber = function (columnTitle) {
  let result = 0;
  for (let i = 0; i < columnTitle.length; i++) {
    // Horner's rule in base 26 with digits 1..26.
    result = result * 26 + (columnTitle.charCodeAt(i) - 64);
  }
  return result;
};

module.exports = { titleToNumber };
