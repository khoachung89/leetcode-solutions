/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var smallestRangeI = function (nums, k) {
  let lo = Infinity;
  let hi = -Infinity;
  for (const x of nums) {
    lo = Math.min(lo, x);
    hi = Math.max(hi, x);
  }
  // raise the minimum by k and lower the maximum by k; the gap cannot go below 0
  return Math.max(0, hi - lo - 2 * k);
};

module.exports = { smallestRangeI };
