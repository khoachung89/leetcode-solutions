/**
 * @param {string} s
 * @return {string}
 */
var removeDuplicates = function (s) {
  const stack = [];
  for (const c of s) {
    if (stack.length && stack[stack.length - 1] === c) {
      stack.pop(); // c cancels the character just before it
    } else {
      stack.push(c);
    }
  }
  return stack.join("");
};

module.exports = { removeDuplicates };
