/**
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
var sumBase = function (n, k) {
  let total = 0;
  while (n > 0) {
    total += n % k; // lowest base-k digit
    n = Math.floor(n / k);
  }
  return total;
};

module.exports = { sumBase };
