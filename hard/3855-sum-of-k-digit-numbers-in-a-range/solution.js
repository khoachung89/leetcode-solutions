const MOD = 1000000007n;

function powMod(base, exp) {
  let result = 1n;
  base %= MOD;
  while (exp > 0n) {
    if (exp & 1n) result = (result * base) % MOD;
    base = (base * base) % MOD;
    exp >>= 1n;
  }
  return result;
}

/**
 * @param {number} l
 * @param {number} r
 * @param {number} k
 * @return {number}
 */
var sumOfNumbers = function (l, r, k) {
  const m = BigInt(r - l + 1);
  const digitSum = BigInt(((l + r) * (r - l + 1)) / 2);
  const K = BigInt(k);
  const repunit = (((powMod(10n, K) - 1n + MOD) % MOD) * powMod(9n, MOD - 2n)) % MOD;
  return Number((((digitSum * powMod(m, K - 1n)) % MOD) * repunit) % MOD);
};

module.exports = { sumOfNumbers };
