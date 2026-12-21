/**
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
var countValidSequences = function (n, k) {
  // All sequences of k positive parts summing to n: C(n-1, k-1) (stars and bars).
  // The product is odd only when every part is odd; write part = 2a + 1 with a >= 0,
  // then sum(a) = (n - k) / 2, giving C((n-k)/2 + k - 1, k - 1) when n - k is even.
  const MOD = 1000000007n;
  const fact = new Array(n + 1);
  fact[0] = 1n;
  for (let i = 1; i <= n; i++) fact[i] = (fact[i - 1] * BigInt(i)) % MOD;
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
  const inv = new Array(n + 1);
  inv[n] = power(fact[n], MOD - 2n);
  for (let i = n; i > 0; i--) inv[i - 1] = (inv[i] * BigInt(i)) % MOD;
  const comb = (a, b) => (b < 0 || b > a ? 0n : (((fact[a] * inv[b]) % MOD) * inv[a - b]) % MOD);
  const total = comb(n - 1, k - 1);
  const odd = (n - k) % 2 === 0 ? comb((n - k) / 2 + k - 1, k - 1) : 0n;
  return Number((((total - odd) % MOD) + MOD) % MOD);
};

module.exports = { countValidSequences };
