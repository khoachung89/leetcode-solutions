/**
 * @param {number} n
 * @return {number}
 */
var arrangeCoins = function (n) {
  // largest k with k * (k + 1) / 2 <= n
  let lo = 0;
  let hi = n;
  while (lo < hi) {
    const mid = Math.floor((lo + hi + 1) / 2); // upper middle so the loop always shrinks
    if ((mid * (mid + 1)) / 2 <= n) lo = mid;
    else hi = mid - 1;
  }
  return lo;
};

module.exports = { arrangeCoins };
