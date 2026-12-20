/**
 * @param {number} x
 * @return {number}
 */
var mySqrt = function (x) {
  // Largest r with r * r <= x lies in [0, x].
  let lo = 0;
  let hi = x;
  while (lo < hi) {
    const mid = Math.floor((lo + hi + 1) / 2); // round up so lo = mid always makes progress
    if (mid <= x / mid) lo = mid; // same as mid * mid <= x, without a huge product
    else hi = mid - 1;
  }
  return lo;
};

module.exports = { mySqrt };
