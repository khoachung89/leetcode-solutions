/**
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
var minimumSum = function (n, k) {
  // Take 1..m (m = min(n, k // 2)): no two of them sum to k.
  const m = Math.min(n, Math.floor(k / 2));
  const rest = n - m;
  // The other values start at k: nothing at or above k has a partner below it.
  return (m * (m + 1)) / 2 + rest * k + (rest * (rest - 1)) / 2;
};

module.exports = { minimumSum };
