/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var findPairs = function (nums, k) {
  const count = new Map();
  for (const x of nums) count.set(x, (count.get(x) || 0) + 1);
  let pairs = 0;
  for (const [x, c] of count) {
    if (k === 0) {
      if (c > 1) pairs++; // a pair (x, x) needs the value twice
    } else if (count.has(x + k)) {
      pairs++; // each distinct x counted once with partner x + k
    }
  }
  return pairs;
};

module.exports = { findPairs };
