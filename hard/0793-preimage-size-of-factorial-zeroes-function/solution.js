/**
 * @param {number} k
 * @return {number}
 */
var preimageSizeFZF = function (k) {
  const zeros = (x) => {
    // trailing zeroes of x!
    let total = 0;
    while (x > 0) {
      x = Math.floor(x / 5);
      total += x;
    }
    return total;
  };
  const firstWithAtLeast = (t) => {
    // smallest x with zeros(x) >= t; zeros(5t) >= t
    let lo = 0,
      hi = 5 * t;
    while (lo < hi) {
      const mid = Math.floor((lo + hi) / 2);
      if (zeros(mid) >= t) hi = mid;
      else lo = mid + 1;
    }
    return lo;
  };
  // x values with exactly k zeroes form the range [first(k), first(k + 1)).
  return firstWithAtLeast(k + 1) - firstWithAtLeast(k);
};

module.exports = { preimageSizeFZF };
