/**
 * @param {number} n
 * @param {number} m
 * @param {number} k
 * @return {number}
 */
var minCuttingCost = function (n, m, k) {
  // At most one log can be longer than k; cut it into k and the rest.
  if (n > k) return k * (n - k);
  if (m > k) return k * (m - k);
  return 0;
};

module.exports = { minCuttingCost };
