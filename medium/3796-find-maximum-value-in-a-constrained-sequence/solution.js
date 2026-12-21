/**
 * @param {number} n
 * @param {number[][]} restrictions
 * @param {number[]} diff
 * @return {number}
 */
var findMaxVal = function (n, restrictions, diff) {
  const cap = new Array(n).fill(Infinity); // upper bound every valid sequence respects
  cap[0] = 0;
  for (const [idx, maxVal] of restrictions) cap[idx] = Math.min(cap[idx], maxVal);
  // a value can rise at most diff[i] per step, from either side
  for (let i = 0; i < n - 1; i++) cap[i + 1] = Math.min(cap[i + 1], cap[i] + diff[i]);
  for (let i = n - 2; i >= 0; i--) cap[i] = Math.min(cap[i], cap[i + 1] + diff[i]);
  // the caps themselves form a valid sequence, so the largest cap is reachable
  let best = 0;
  for (const c of cap) best = Math.max(best, c);
  return best;
};

module.exports = { findMaxVal };
