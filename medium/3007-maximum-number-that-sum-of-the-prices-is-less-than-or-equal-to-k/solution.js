/**
 * @param {number} k
 * @param {number} x
 * @return {number}
 */
var findMaximumNumber = function (k, x) {
  // total price of 1..n, counted bit position by bit position.
  // Numbers stay below 2^53, and we stop as soon as the total passes k, so doubles are exact.
  const fits = (n) => {
    let total = 0;
    for (let b = x - 1; 2 ** b <= n; b += x) {
      const half = 2 ** b, block = 2 * half;
      total += Math.floor((n + 1) / block) * half + Math.max(0, ((n + 1) % block) - half);
      if (total > k) return false;
    }
    return true;
  };
  // every number from 2^(x-1) on has a set bit at position x about half the time,
  // so the answer is below 2k + 2^x
  let lo = 0, hi = 2 * k + 2 ** x;
  while (lo < hi) {
    const mid = Math.floor((lo + hi + 1) / 2);
    if (fits(mid)) lo = mid;
    else hi = mid - 1;
  }
  return lo;
};

module.exports = { findMaximumNumber };
