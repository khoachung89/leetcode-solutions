/**
 * @param {string} num1
 * @param {string} num2
 * @return {string}
 */
var addStrings = function (num1, num2) {
  let i = num1.length - 1;
  let j = num2.length - 1;
  let carry = 0;
  const out = [];
  while (i >= 0 || j >= 0 || carry) {
    let total = carry;
    if (i >= 0) total += num1.charCodeAt(i--) - 48;
    if (j >= 0) total += num2.charCodeAt(j--) - 48;
    out.push(total % 10);
    carry = Math.floor(total / 10);
  }
  return out.reverse().join("");
};

module.exports = { addStrings };
