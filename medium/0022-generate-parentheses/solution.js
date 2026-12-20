/**
 * @param {number} n
 * @return {string[]}
 */
var generateParenthesis = function (n) {
  const result = [];
  const path = [];
  const backtrack = (opened, closed) => {
    if (path.length === 2 * n) {
      result.push(path.join(""));
      return;
    }
    if (opened < n) {
      // still have "(" to place
      path.push("(");
      backtrack(opened + 1, closed);
      path.pop();
    }
    if (closed < opened) {
      // a ")" must match an earlier "("
      path.push(")");
      backtrack(opened, closed + 1);
      path.pop();
    }
  };
  backtrack(0, 0);
  return result;
};

module.exports = { generateParenthesis };
