/**
 * @param {number} n
 * @param {number} pos
 * @param {number} k
 * @return {number}
 */
var countVisiblePeople = function (n, pos, k) {
  const MOD = 1000000007n;
  // Each other person has exactly one visible direction, so the visible set is any
  // k of the n - 1 others: C(n - 1, k); the person at pos picks freely: times 2.
  const m = BigInt(n - 1);
  const K = BigInt(k);
  let num = 1n;
  let den = 1n;
  for (let i = 1n; i <= K; i++) {
    num = (num * (m - K + i)) % MOD;
    den = (den * i) % MOD;
  }
  const power = (b, e) => {
    let r = 1n;
    b %= MOD;
    while (e > 0n) {
      if (e & 1n) r = (r * b) % MOD;
      b = (b * b) % MOD;
      e >>= 1n;
    }
    return r;
  };
  return Number((2n * num * power(den, MOD - 2n)) % MOD);
};

module.exports = { countVisiblePeople };
