/**
 * @param {string} s
 * @return {string}
 */
var removeDuplicateLetters = function (s) {
  const last = new Map(); // last position of every letter
  for (let i = 0; i < s.length; i++) last.set(s[i], i);
  const stack = [];
  const inStack = new Set();
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (inStack.has(ch)) continue; // already placed at its best spot
    // Pop bigger letters that will appear again later: placing ch first is smaller.
    while (stack.length && stack[stack.length - 1] > ch && last.get(stack[stack.length - 1]) > i) {
      inStack.delete(stack.pop());
    }
    stack.push(ch);
    inStack.add(ch);
  }
  return stack.join("");
};

module.exports = { removeDuplicateLetters };
