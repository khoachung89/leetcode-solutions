/**
 * @param {string} s
 * @return {number}
 */
var calculate = function (s) {
  let total = 0; // sum of finished terms
  let last = 0; // current term (a product/quotient chain), not yet added
  let num = 0;
  let op = "+"; // operator in front of num
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    const isDigit = ch >= "0" && ch <= "9";
    if (isDigit) num = num * 10 + (ch.charCodeAt(0) - 48);
    if ((!isDigit && ch !== " ") || i === s.length - 1) {
      if (op === "+") {
        total += last;
        last = num;
      } else if (op === "-") {
        total += last;
        last = -num;
      } else if (op === "*") {
        last *= num;
      } else {
        last = Math.trunc(last / num); // truncate toward zero
      }
      op = ch;
      num = 0;
    }
  }
  return total + last;
};

module.exports = { calculate };
