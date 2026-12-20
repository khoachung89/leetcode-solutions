/**
 * @param {number} n
 * @param {number} maxValue
 * @return {number}
 */
var idealArrays = function (n, maxValue) {
  const MOD = 1000000007n;
  const MAX_E = 14; // 2^14 > 10^4, so no prime exponent is larger
  const size = n + MAX_E;
  const fact = new Array(size).fill(1n);
  for (let i = 1; i < size; i++) fact[i] = (fact[i - 1] * BigInt(i)) % MOD;
  const powMod = (b, e) => {
    let r = 1n;
    b %= MOD;
    while (e > 0n) {
      if (e & 1n) r = (r * b) % MOD;
      b = (b * b) % MOD;
      e >>= 1n;
    }
    return r;
  };
  const inv = new Array(size).fill(1n);
  inv[size - 1] = powMod(fact[size - 1], MOD - 2n);
  for (let i = size - 1; i > 0; i--) inv[i - 1] = (inv[i] * BigInt(i)) % MOD;

  // ways[e]: spread e copies of one prime over n-1 gaps = C(n-1+e, e)
  const ways = [];
  for (let e = 0; e < MAX_E; e++) ways.push((((fact[n - 1 + e] * inv[e]) % MOD) * inv[n - 1]) % MOD);

  // smallest prime factor sieve
  const spf = new Int32Array(maxValue + 1);
  for (let i = 0; i <= maxValue; i++) spf[i] = i;
  for (let p = 2; p * p <= maxValue; p++) {
    if (spf[p] !== p) continue;
    for (let m = p * p; m <= maxValue; m += p) if (spf[m] === m) spf[m] = p;
  }

  let total = 0n;
  for (let v = 1; v <= maxValue; v++) {
    let res = 1n;
    let x = v;
    while (x > 1) {
      const q = spf[x];
      let e = 0;
      while (x % q === 0) {
        x /= q;
        e++;
      }
      res = (res * ways[e]) % MOD;
    }
    total = (total + res) % MOD;
  }
  return Number(total);
};

module.exports = { idealArrays };
