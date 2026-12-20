/**
 * @param {string} s
 * @return {number}
 */
var calculate = function (s) {
  let result = 0; // value of the current parenthesis level so far
  let sign = 1; // sign in front of the number being read
  let num = 0;
  const stack = []; // saved (result, sign) of outer levels
  for (const ch of s) {
    if (ch >= "0" && ch <= "9") {
      num = num * 10 + (ch.charCodeAt(0) - 48);
    } else if (ch === "+" || ch === "-") {
      result += sign * num;
      num = 0;
      sign = ch === "+" ? 1 : -1;
    } else if (ch === "(") {
      stack.push(result, sign);
      result = 0;
      sign = 1;
    } else if (ch === ")") {
      result += sign * num;
      num = 0;
      result *= stack.pop(); // sign in front of the parenthesis
      result += stack.pop(); // outer level's value before it
    }
    // spaces are skipped
  }
  return result + sign * num;
};

module.exports = { calculate };
