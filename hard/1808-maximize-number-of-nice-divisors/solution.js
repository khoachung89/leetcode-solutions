/**
 * @param {number} primeFactors
 * @return {number}
 */
var maxNiceDivisors = function (primeFactors) {
  const MOD = 1000000007n;
  const power = (base, exp) => {
    let result = 1n, b = BigInt(base) % MOD, e = BigInt(exp);
    while (e > 0n) {
      if (e & 1n) result = (result * b) % MOD;
      b = (b * b) % MOD;
      e >>= 1n;
    }
    return result;
  };
  if (primeFactors <= 3) return primeFactors;
  const q = Math.floor(primeFactors / 3), r = primeFactors % 3;
  if (r === 0) return Number(power(3, q));
  if (r === 1) return Number((power(3, q - 1) * 4n) % MOD);
  return Number((power(3, q) * 2n) % MOD);
};

module.exports = { maxNiceDivisors };
