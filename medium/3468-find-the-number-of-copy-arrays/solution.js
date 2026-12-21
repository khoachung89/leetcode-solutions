/**
 * @param {number[]} original
 * @param {number[][]} bounds
 * @return {number}
 */
var countArrays = function (original, bounds) {
  // copy[i] = copy[0] + (original[i] - original[0]); intersect the ranges for copy[0].
  let [lo, hi] = bounds[0];
  for (let i = 1; i < original.length; i++) {
    const shift = original[i] - original[0];
    lo = Math.max(lo, bounds[i][0] - shift);
    hi = Math.min(hi, bounds[i][1] - shift);
  }
  return Math.max(0, hi - lo + 1);
};

module.exports = { countArrays };
