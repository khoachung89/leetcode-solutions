/**
 * @param {string} s
 * @param {string} t
 * @param {number} k
 * @return {number}
 */
var numberOfWays = function (s, t, k) {
  const MOD = 1000000007n;
  const n = s.length;
  // Every operation is a rotation by a nonzero shift; find the shifts that turn s into t.
  // KMP failure function of t, then scan s + s[:-1].
  const fail = new Int32Array(n);
  for (let i = 1, j = 0; i < n; i++) {
    while (j && t[i] !== t[j]) j = fail[j - 1];
    if (t[i] === t[j]) j++;
    fail[i] = j;
  }
  let zeroOk = false; // shift 0 (s == t)
  let others = 0; // number of nonzero shifts that work
  for (let i = 0, j = 0; i < 2 * n - 1; i++) {
    const ch = s[i % n];
    while (j && ch !== t[j]) j = fail[j - 1];
    if (ch === t[j]) j++;
    if (j === n) {
      if (i - n + 1 === 0) zeroOk = true;
      else others++;
      j = fail[j - 1];
    }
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
  const K = BigInt(k);
  const N = BigInt(n);
  // ways to land on shift 0 / on one given nonzero shift after k moves
  const invN = power(N, MOD - 2n);
  const sign = K % 2n === 0n ? 1n : MOD - 1n;
  const pw = power(N - 1n, K);
  const f0 = ((((pw + (N - 1n) * sign) % MOD) + MOD) % MOD) * invN % MOD;
  const f1 = (((pw - sign) % MOD + MOD) % MOD) * invN % MOD;
  return Number(((zeroOk ? f0 : 0n) + BigInt(others) * f1) % MOD);
};

module.exports = { numberOfWays };
