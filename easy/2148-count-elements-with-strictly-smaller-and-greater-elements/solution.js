/**
 * @param {number[]} nums
 * @return {number}
 */
var countElements = function (nums) {
  let lo = Infinity, hi = -Infinity;
  for (const x of nums) {
    lo = Math.min(lo, x);
    hi = Math.max(hi, x);
  }
  // An element has something smaller and something larger exactly when
  // it is neither the minimum nor the maximum.
  let count = 0;
  for (const x of nums) if (x > lo && x < hi) count++;
  return count;
};

module.exports = { countElements };
