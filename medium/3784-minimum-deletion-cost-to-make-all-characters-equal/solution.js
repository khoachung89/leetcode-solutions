/**
 * @param {string} s
 * @param {number[]} cost
 * @return {number}
 */
var minCost = function (s, cost) {
  const perChar = new Map(); // character -> total cost of its occurrences
  let total = 0;
  for (let i = 0; i < s.length; i++) {
    perChar.set(s[i], (perChar.get(s[i]) || 0) + cost[i]);
    total += cost[i];
  }
  let best = 0;
  for (const v of perChar.values()) best = Math.max(best, v);
  // keep every copy of the character whose copies are most expensive to delete
  return total - best;
};

module.exports = { minCost };
