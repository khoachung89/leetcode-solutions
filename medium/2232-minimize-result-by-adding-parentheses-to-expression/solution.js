/**
 * @param {string} expression
 * @return {string}
 */
var minimizeResult = function (expression) {
  const plus = expression.indexOf("+");
  const n = expression.length;
  let bestValue = Infinity;
  let best = "";
  // "(" goes before index i of the left number, ")" goes after index j - 1 of the right one.
  for (let i = 0; i < plus; i++) {
    const outerLeft = i > 0 ? Number(expression.slice(0, i)) : 1;
    const innerLeft = Number(expression.slice(i, plus));
    for (let j = plus + 2; j <= n; j++) {
      const innerRight = Number(expression.slice(plus + 1, j));
      const outerRight = j < n ? Number(expression.slice(j)) : 1;
      const value = outerLeft * (innerLeft + innerRight) * outerRight;
      if (value < bestValue) {
        bestValue = value;
        best = expression.slice(0, i) + "(" + expression.slice(i, j) + ")" + expression.slice(j);
      }
    }
  }
  return best;
};

module.exports = { minimizeResult };
