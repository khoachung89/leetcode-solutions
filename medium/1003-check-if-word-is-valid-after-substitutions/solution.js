/**
 * @param {string} s
 * @return {boolean}
 */
var isValid = function (s) {
  const stack = [];
  for (const ch of s) {
    if (ch === "c") {
      // A 'c' must close an "ab" that is still open on top of the stack.
      const n = stack.length;
      if (n < 2 || stack[n - 1] !== "b" || stack[n - 2] !== "a") return false;
      stack.length = n - 2;
    } else {
      stack.push(ch);
    }
  }
  return stack.length === 0;
};

module.exports = { isValid };
