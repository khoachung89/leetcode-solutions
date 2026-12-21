/**
 * @param {number} l
 * @param {number} r
 * @param {number} k
 * @return {number}
 */
var countKthRoots = function (l, r, k) {
  // x^k <= limit, stopping as soon as the product passes limit
  const powerAtMost = (x, limit) => {
    let p = 1;
    for (let i = 0; i < k; i++) {
      p *= x;
      if (p > limit) return false;
    }
    return true;
  };
  // number of x >= 0 with x^k <= limit
  const atMost = (limit) => {
    if (limit < 0) return 0;
    let lo = 0, hi = Math.max(limit, 1);
    while (lo < hi) {
      const mid = Math.floor((lo + hi + 1) / 2);
      if (powerAtMost(mid, limit)) lo = mid;
      else hi = mid - 1;
    }
    return lo + 1;
  };
  return atMost(r) - atMost(l - 1);
};

module.exports = { countKthRoots };
