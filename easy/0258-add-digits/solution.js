/**
 * @param {number} num
 * @return {number}
 */
var addDigits = function (num) {
  // Digital root: a number and its digit sum leave the same remainder mod 9.
  if (num === 0) return 0;
  return 1 + ((num - 1) % 9);
};

module.exports = { addDigits };
