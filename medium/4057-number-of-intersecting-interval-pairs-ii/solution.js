/**
 * @param {number[][]} intervals
 * @return {number}
 */
var countIntersectingIntervals = function (intervals) {
  const n = intervals.length;
  const starts = intervals.map((iv) => iv[0]).sort((a, b) => a - b);
  // A pair is disjoint exactly when one interval ends before the other starts;
  // count it once, from the interval that ends first.
  let disjoint = 0;
  for (const [, e] of intervals) {
    let lo = 0, hi = n; // first start > e
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (starts[mid] <= e) lo = mid + 1;
      else hi = mid;
    }
    disjoint += n - lo;
  }
  return (n * (n - 1)) / 2 - disjoint;
};

module.exports = { countIntersectingIntervals };
