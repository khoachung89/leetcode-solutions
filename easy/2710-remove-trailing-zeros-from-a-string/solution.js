/**
 * @param {string} num
 * @return {string}
 */
var removeTrailingZeros = function (num) {
  let end = num.length;
  while (end > 0 && num[end - 1] === "0") end--;
  return num.substring(0, end);
};

module.exports = { removeTrailingZeros };
