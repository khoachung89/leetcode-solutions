/**
 * @param {number[][]} arrays
 * @return {number}
 */
var maxDistance = function (arrays) {
  let lo = arrays[0][0];
  let hi = arrays[0][arrays[0].length - 1]; // min and max over the arrays seen so far
  let best = 0;
  for (let i = 1; i < arrays.length; i++) {
    const first = arrays[i][0];
    const last = arrays[i][arrays[i].length - 1];
    // Pair this array only with earlier arrays, so the two ends never come from the same one.
    best = Math.max(best, last - lo, hi - first);
    lo = Math.min(lo, first);
    hi = Math.max(hi, last);
  }
  return best;
};

module.exports = { maxDistance };
