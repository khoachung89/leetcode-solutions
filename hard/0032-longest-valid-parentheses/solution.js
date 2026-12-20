/**
 * @param {string} s
 * @return {number}
 */
var longestValidParentheses = function (s) {
  // stack holds indices of unmatched '(' on top of the last unmatched ')' (start sentinel -1)
  const stack = [-1];
  let best = 0;
  for (let i = 0; i < s.length; i++) {
    if (s[i] === "(") {
      stack.push(i);
    } else {
      stack.pop();
      if (stack.length === 0) stack.push(i); // unmatched ')': new base for later runs
      else best = Math.max(best, i - stack[stack.length - 1]);
    }
  }
  return best;
};

module.exports = { longestValidParentheses };
