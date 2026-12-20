/**
 * @param {string} s
 * @return {string[]}
 */
var removeInvalidParentheses = function (s) {
  // How many "(" and ")" must go: unmatched ")" while scanning, leftover "(" at the end.
  let open = 0;
  let removeRight = 0;
  for (const ch of s) {
    if (ch === "(") open++;
    else if (ch === ")") {
      if (open > 0) open--;
      else removeRight++;
    }
  }
  const removeLeft = open;

  const result = new Set();
  const path = [];

  const dfs = (i, balance, rmLeft, rmRight) => {
    if (i === s.length) {
      if (balance === 0 && rmLeft === 0 && rmRight === 0) result.add(path.join(""));
      return;
    }
    const ch = s[i];
    // Option 1: drop this bracket if we still owe a removal of its kind.
    if (ch === "(" && rmLeft > 0) dfs(i + 1, balance, rmLeft - 1, rmRight);
    if (ch === ")" && rmRight > 0) dfs(i + 1, balance, rmLeft, rmRight - 1);
    // Option 2: keep it (a ")" may only close an open "(").
    if (ch === ")" && balance === 0) return;
    path.push(ch);
    const delta = ch === "(" ? 1 : ch === ")" ? -1 : 0;
    dfs(i + 1, balance + delta, rmLeft, rmRight);
    path.pop();
  };

  dfs(0, 0, removeLeft, removeRight);
  return [...result];
};

module.exports = { removeInvalidParentheses };
