/**
 * @param {string} s
 * @return {string}
 */
var clearDigits = function (s) {
  const stack = [];
  for (const ch of s) {
    if (ch >= "0" && ch <= "9") stack.pop(); // the digit cancels the closest letter to its left
    else stack.push(ch);
  }
  return stack.join("");
};

module.exports = { clearDigits };
