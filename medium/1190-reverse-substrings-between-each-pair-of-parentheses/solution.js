/**
 * @param {string} s
 * @return {string}
 */
var reverseParentheses = function (s) {
  const n = s.length;
  const pair = new Array(n).fill(0); // index of the matching parenthesis
  const stack = [];
  for (let i = 0; i < n; i++) {
    if (s[i] === "(") stack.push(i);
    else if (s[i] === ")") {
      const j = stack.pop();
      pair[i] = j;
      pair[j] = i;
    }
  }
  const out = [];
  for (let i = 0, step = 1; i < n; i += step) {
    if (s[i] === "(" || s[i] === ")") {
      i = pair[i]; // jump to the partner and turn around
      step = -step;
    } else out.push(s[i]);
  }
  return out.join("");
};

module.exports = { reverseParentheses };
