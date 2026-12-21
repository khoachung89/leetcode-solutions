/**
 * @param {string} s
 * @return {string}
 */
var resultingString = function (s) {
  const stack = [];
  for (const ch of s) {
    if (stack.length) {
      const diff = Math.abs(stack[stack.length - 1].charCodeAt(0) - ch.charCodeAt(0));
      if (diff === 1 || diff === 25) { // neighbours on the circular alphabet
        stack.pop();
        continue;
      }
    }
    stack.push(ch);
  }
  return stack.join("");
};

module.exports = { resultingString };
