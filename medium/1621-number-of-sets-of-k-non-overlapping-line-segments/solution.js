/**
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
var numberOfSets = function (n, k) {
  const MOD = 1000000007n;
  const modPow = (b, e) => {
    let r = 1n;
    b %= MOD;
    while (e > 0n) {
      if (e & 1n) r = (r * b) % MOD;
      b = (b * b) % MOD;
      e >>= 1n;
    }
    return r;
  };
  // Answer = C(n + k - 1, 2k): pick 2k positions out of n + k - 1 "stretched" points.
  const m = BigInt(n + k - 1);
  const r = 2 * k;
  let num = 1n, den = 1n;
  for (let i = 0; i < r; i++) {
    num = (num * (m - BigInt(i))) % MOD;
    den = (den * BigInt(i + 1)) % MOD;
  }
  return Number((num * modPow(den, MOD - 2n)) % MOD);
};

module.exports = { numberOfSets };
