/**
 * @param {number[]} arr
 * @param {number} k
 * @return {number}
 */
var kConcatenationMaxSum = function (arr, k) {
  const MOD = 1000000007;
  const kadane = (times) => {
    let best = 0, cur = 0; // the empty subarray is allowed
    for (let t = 0; t < times; t++) {
      for (const x of arr) {
        cur = Math.max(cur + x, x);
        best = Math.max(best, cur);
      }
    }
    return best;
  };
  if (k === 1) return kadane(1) % MOD;
  let best = kadane(2); // covers any run crossing one seam
  const total = arr.reduce((a, b) => a + b, 0);
  if (total > 0) best += (k - 2) * total; // at most ~1e14, exact in a double
  return best % MOD;
};

module.exports = { kConcatenationMaxSum };
