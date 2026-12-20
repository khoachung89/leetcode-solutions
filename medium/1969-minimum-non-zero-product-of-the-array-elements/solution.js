/**
 * @param {number} p
 * @return {number}
 */
var minNonZeroProduct = function (p) {
  const MOD = 1000000007n;
  const top = (1n << BigInt(p)) - 1n; // the largest number, kept as is
  // the other numbers pair up into (top - 1) * 1, and there are 2^(p-1) - 1 such pairs
  let exp = (1n << BigInt(p - 1)) - 1n;
  let base = (top - 1n) % MOD;
  let result = top % MOD;
  while (exp > 0n) {
    if (exp & 1n) result = (result * base) % MOD;
    base = (base * base) % MOD;
    exp >>= 1n;
  }
  return Number(result);
};

module.exports = { minNonZeroProduct };
