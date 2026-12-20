/**
 * @param {string} s
 * @return {string}
 */
var smallestSubsequence = function (s) {
  const last = new Map(); // last index of each letter
  for (let i = 0; i < s.length; i++) last.set(s[i], i);
  const stack = [];
  const inStack = new Set();
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (inStack.has(ch)) continue;
    // Pop a larger letter if it appears again later: we can take it then.
    while (stack.length && stack[stack.length - 1] > ch && last.get(stack[stack.length - 1]) > i) {
      inStack.delete(stack.pop());
    }
    stack.push(ch);
    inStack.add(ch);
  }
  return stack.join("");
};

module.exports = { smallestSubsequence };
