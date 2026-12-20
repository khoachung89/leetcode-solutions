const gcd = (x, y) => (y === 0 ? x : gcd(y, x % y));

/**
 * @param {number} n
 * @param {number} a
 * @param {number} b
 * @return {number}
 */
var nthMagicalNumber = function (n, a, b) {
  const MOD = 1e9 + 7;
  const lcm = (a / gcd(a, b)) * b;
  // Magical numbers <= x, by inclusion-exclusion.
  const count = (x) => Math.floor(x / a) + Math.floor(x / b) - Math.floor(x / lcm);
  // count(x) never decreases, so binary search the smallest x with count(x) >= n.
  // Every value stays below 4 * 10^13, well inside the exact range of a double.
  let lo = Math.min(a, b);
  let hi = n * Math.min(a, b);
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (count(mid) >= n) hi = mid;
    else lo = mid + 1;
  }
  return lo % MOD;
};

module.exports = { nthMagicalNumber };
