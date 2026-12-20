/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var smallestRangeII = function (nums, k) {
  const a = [...nums].sort((x, y) => x - y);
  const n = a.length;
  let best = a[n - 1] - a[0]; // everything moved the same way
  for (let i = 0; i < n - 1; i++) {
    // a[0..i] go up by k, a[i+1..] go down by k
    const hi = Math.max(a[i] + k, a[n - 1] - k);
    const lo = Math.min(a[0] + k, a[i + 1] - k);
    best = Math.min(best, hi - lo);
  }
  return best;
};

module.exports = { smallestRangeII };
