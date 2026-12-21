const MOD = 1000000007n;

/**
 * @param {number} n
 * @return {number}
 */
var countGoodStrings = function (n) {
  // Good strings = a/b strings whose maximal runs all have odd length.
  // Compositions of n into odd parts: Fibonacci F(n); times 2 for the first letter.
  // Fast doubling on BigInt, because products of residues exceed 2^53.
  const fib = (m) => {
    if (m === 0n) return [0n, 1n];
    const [f, g] = fib(m >> 1n);
    const c = (f * (((2n * g - f) % MOD) + MOD)) % MOD;
    const d = (f * f + g * g) % MOD;
    return m & 1n ? [d, (c + d) % MOD] : [c, d];
  };
  return Number((2n * fib(BigInt(n))[0]) % MOD);
};

module.exports = { countGoodStrings };
