const MOD = 1000000007n;

const power = (base, exp) => {
  let result = 1n;
  let b = BigInt(base) % MOD;
  let e = exp;
  while (e > 0) {
    if (e & 1) result = (result * b) % MOD;
    b = (b * b) % MOD;
    e >>= 1;
  }
  return result;
};

/**
 * @param {number} n
 * @return {number}
 */
var stringCount = function (n) {
  // Count the strings that miss the multiset {l, e, e, t} and subtract.
  // Bad events: A = no 'l', B = fewer than two 'e', C = no 't'.
  const N = BigInt(n);
  const total = power(26, n);
  const single = 3n * power(25, n) + N * power(25, n - 1); // |A| + |B| + |C|
  const double = 3n * power(24, n) + 2n * N * power(24, n - 1); // pairwise intersections
  const triple = power(23, n) + N * power(23, n - 1); // |A∩B∩C|
  const ans = (((total - single + double - triple) % MOD) + MOD) % MOD;
  return Number(ans);
};

module.exports = { stringCount };
