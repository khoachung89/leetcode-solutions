/**
 * @param {number} n
 * @return {number}
 */
var concatenatedBinary = function (n) {
  const MOD = 1000000007;
  let res = 0;
  let bits = 0; // bit length of the current number i
  for (let i = 1; i <= n; i++) {
    if ((i & (i - 1)) === 0) bits++; // i is a power of two: one more bit
    // res < 2^30 and 2^bits <= 2^17, so the product stays below 2^53
    res = (res * (1 << bits) + i) % MOD;
  }
  return res;
};

module.exports = { concatenatedBinary };
