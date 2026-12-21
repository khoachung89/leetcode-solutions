/**
 * @param {number} x
 * @param {number} y
 * @return {number}
 */
var minimumOperationsToMakeEqual = function (x, y) {
  const memo = new Map();
  const go = (v) => {
    if (v <= y) return y - v; // dividing would only move further away
    if (memo.has(v)) return memo.get(v);
    let best = v - y;
    for (const d of [5, 11]) {
      const r = v % d, q = Math.floor(v / d);
      // step down to a multiple of d, or up to the next one, then divide
      best = Math.min(best, r + 1 + go(q), d - r + 1 + go(q + 1));
    }
    memo.set(v, best);
    return best;
  };
  return go(x);
};

module.exports = { minimumOperationsToMakeEqual };
