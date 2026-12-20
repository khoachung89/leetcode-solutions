/**
 * @param {number[]} target
 * @param {number[]} arr
 * @return {boolean}
 */
var canBeEqual = function (target, arr) {
  // Reversals of length 2 are adjacent swaps, which can reach any ordering,
  // so only the multiset of values matters.
  if (target.length !== arr.length) return false;
  const count = new Map();
  for (const x of target) count.set(x, (count.get(x) || 0) + 1);
  for (const x of arr) {
    const c = count.get(x) || 0;
    if (c === 0) return false;
    count.set(x, c - 1);
  }
  return true;
};

module.exports = { canBeEqual };
