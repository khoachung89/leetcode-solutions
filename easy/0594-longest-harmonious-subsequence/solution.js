/**
 * @param {number[]} nums
 * @return {number}
 */
var findLHS = function (nums) {
  const count = new Map();
  for (const x of nums) count.set(x, (count.get(x) || 0) + 1);
  let best = 0;
  // A harmonious subsequence uses only the values x and x + 1 (both present).
  for (const [x, c] of count) {
    const next = count.get(x + 1);
    if (next !== undefined) best = Math.max(best, c + next);
  }
  return best;
};

module.exports = { findLHS };
