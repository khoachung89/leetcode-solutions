/**
 * @param {number[]} nums
 * @return {boolean}
 */
var isPossible = function (nums) {
  const left = new Map(); // values not yet placed in any run
  const ends = new Map(); // ends.get(v) = number of runs (length >= 3) ending at v
  const get = (m, v) => m.get(v) || 0;
  for (const x of nums) left.set(x, get(left, x) + 1);
  for (const x of nums) {
    if (get(left, x) === 0) continue; // already used as part of a run started earlier
    left.set(x, get(left, x) - 1);
    if (get(ends, x - 1) > 0) {
      // Greedy: extend an existing run rather than start a new one.
      ends.set(x - 1, get(ends, x - 1) - 1);
      ends.set(x, get(ends, x) + 1);
    } else if (get(left, x + 1) > 0 && get(left, x + 2) > 0) {
      // Start a new run x, x+1, x+2 right away so it is never too short.
      left.set(x + 1, get(left, x + 1) - 1);
      left.set(x + 2, get(left, x + 2) - 1);
      ends.set(x + 2, get(ends, x + 2) + 1);
    } else {
      return false;
    }
  }
  return true;
};

module.exports = { isPossible };
