/**
 * @param {string} s
 * @return {number}
 */
var minLength = function (s) {
  const stack = [];
  for (const ch of s) {
    const top = stack[stack.length - 1];
    if ((top === "A" && ch === "B") || (top === "C" && ch === "D")) stack.pop(); // "AB" or "CD" disappears
    else stack.push(ch);
  }
  return stack.length;
};

module.exports = { minLength };
