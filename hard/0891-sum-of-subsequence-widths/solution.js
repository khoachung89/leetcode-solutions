/**
 * @param {number[]} nums
 * @return {number}
 */
var sumSubseqWidths = function (nums) {
  const MOD = 1000000007;
  const a = [...nums].sort((x, y) => x - y);
  const n = a.length;
  const pow2 = new Array(n).fill(1);
  for (let i = 1; i < n; i++) pow2[i] = (pow2[i - 1] * 2) % MOD;
  let total = 0;
  for (let i = 0; i < n; i++) {
    // a[i] is the maximum of 2^i subsequences and the minimum of 2^(n-1-i).
    // |a[i] * diff| < 1e5 * 1e9 + 7, safely below 2^53.
    total = (total + a[i] * (pow2[i] - pow2[n - 1 - i])) % MOD;
  }
  return ((total % MOD) + MOD) % MOD;
};

module.exports = { sumSubseqWidths };
