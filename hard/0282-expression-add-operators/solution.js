/**
 * @param {string} num
 * @param {number} target
 * @return {string[]}
 */
var addOperators = function (num, target) {
  const result = [];
  const n = num.length;

  // value: value of expr so far; last: the last term added (signed), kept so
  // that a '*' can undo it and multiply it instead. Values stay below 2^53.
  const backtrack = (i, expr, value, last) => {
    if (i === n) {
      if (value === target) result.push(expr);
      return;
    }
    for (let j = i; j < n; j++) {
      if (j > i && num[i] === "0") break; // a multi-digit operand may not start with 0
      const text = num.slice(i, j + 1);
      const cur = Number(text);
      if (i === 0) {
        backtrack(j + 1, text, cur, cur);
      } else {
        backtrack(j + 1, expr + "+" + text, value + cur, cur);
        backtrack(j + 1, expr + "-" + text, value - cur, -cur);
        backtrack(j + 1, expr + "*" + text, value - last + last * cur, last * cur);
      }
    }
  };

  backtrack(0, "", 0, 0);
  return result;
};

module.exports = { addOperators };
