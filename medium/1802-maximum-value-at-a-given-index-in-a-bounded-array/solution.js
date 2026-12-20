/**
 * @param {number} n
 * @param {number} index
 * @param {number} maxSum
 * @return {number}
 */
var maxValue = function (n, index, maxSum) {
  // sum of cnt cells next to a peak v, each one less than the last, never below 1
  const side = (v, cnt) => {
    if (v - 1 >= cnt) return ((v - 1 + v - cnt) * cnt) / 2;
    return ((v - 1) * v) / 2 + (cnt - (v - 1));
  };
  let lo = 1, hi = maxSum;
  while (lo < hi) {
    const mid = Math.floor((lo + hi + 1) / 2);
    if (mid + side(mid, index) + side(mid, n - index - 1) <= maxSum) lo = mid;
    else hi = mid - 1;
  }
  return lo;
};

module.exports = { maxValue };
