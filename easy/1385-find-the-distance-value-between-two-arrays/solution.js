/**
 * @param {number[]} arr1
 * @param {number[]} arr2
 * @param {number} d
 * @return {number}
 */
var findTheDistanceValue = function (arr1, arr2, d) {
  const sorted = [...arr2].sort((a, b) => a - b);
  const lowerBound = (target) => {
    let lo = 0, hi = sorted.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (sorted[mid] < target) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  };
  let count = 0;
  for (const x of arr1) {
    // First value of arr2 that is >= x - d; x is too close if it is also <= x + d.
    const i = lowerBound(x - d);
    if (i === sorted.length || sorted[i] > x + d) count++;
  }
  return count;
};

module.exports = { findTheDistanceValue };
