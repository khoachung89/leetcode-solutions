const MOD = 1000000007;

// a * b % MOD without losing precision: split b into 16-bit halves
const mul = (a, b) => ((a * (b >>> 16)) % MOD * 65536 + a * (b & 65535)) % MOD;

const power = (b, e) => {
  let r = 1;
  b %= MOD;
  while (e > 0) {
    if (e & 1) r = mul(r, b);
    b = mul(b, b);
    e >>= 1;
  }
  return r;
};

/**
 * @param {number} n
 * @param {number} m
 * @param {number} k
 * @return {number}
 */
var countGoodArrays = function (n, m, k) {
  // choose which k of the n - 1 adjacent pairs are equal, m choices for the first value,
  // and m - 1 choices for every value that starts a new block
  const fact = new Array(n).fill(1);
  for (let i = 1; i < n; i++) fact[i] = mul(fact[i - 1], i);
  const choose = mul(fact[n - 1], power(mul(fact[k], fact[n - 1 - k]), MOD - 2));
  return mul(mul(choose, m), power(m - 1, n - 1 - k));
};

module.exports = { countGoodArrays };
