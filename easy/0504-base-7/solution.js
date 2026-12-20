/**
 * @param {number} num
 * @return {string}
 */
var convertToBase7 = function (num) {
  if (num === 0) return "0";
  let n = Math.abs(num);
  const digits = [];
  while (n > 0) {
    digits.push(n % 7); // least significant digit first
    n = Math.floor(n / 7);
  }
  if (num < 0) digits.push("-");
  return digits.reverse().join("");
};

module.exports = { convertToBase7 };
