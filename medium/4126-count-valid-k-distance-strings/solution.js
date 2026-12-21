/**
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
var countValidStrings = function (n, k) {
  const MOD = 1000000007n;
  const power = (base, exp) => {
    let result = 1n;
    let b = BigInt(base) % MOD;
    for (let e = exp; e > 0; e >>= 1) {
      if (e & 1) result = (result * b) % MOD;
      b = (b * b) % MOD;
    }
    return result;
  };
  // The first k characters are free; every later one only has to differ from the one k places back.
  return Number((power(26, k) * power(25, n - k)) % MOD);
};

module.exports = { countValidStrings };
