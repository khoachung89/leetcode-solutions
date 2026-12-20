/**
 * @param {string} expression
 * @return {number}
 */
var minOperationsToFlip = function (expression) {
  // a pair is [value, minimum cost to flip that value]
  const combine = (a, op, b) => {
    const [v1, c1] = a, [v2, c2] = b;
    if (op === '&') {
      if (v1 === 1 && v2 === 1) return [1, Math.min(c1, c2)];
      if (v1 === 0 && v2 === 0) return [0, Math.min(c1, c2) + 1];
      return [0, 1];
    }
    if (v1 === 0 && v2 === 0) return [0, Math.min(c1, c2)];
    if (v1 === 1 && v2 === 1) return [1, Math.min(c1, c2) + 1];
    return [1, 1];
  };
  const saved = []; // [cur, op] of the enclosing levels
  let cur = null, op = '';
  for (const ch of expression) {
    if (ch === '0' || ch === '1') {
      const operand = [ch === '1' ? 1 : 0, 1];
      cur = cur === null ? operand : combine(cur, op, operand);
    } else if (ch === '&' || ch === '|') {
      op = ch;
    } else if (ch === '(') {
      saved.push([cur, op]);
      cur = null;
      op = '';
    } else { // ')'
      const operand = cur;
      [cur, op] = saved.pop();
      cur = cur === null ? operand : combine(cur, op, operand);
    }
  }
  return cur[1];
};

module.exports = { minOperationsToFlip };
