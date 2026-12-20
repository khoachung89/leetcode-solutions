/**
 * @param {number} n
 * @return {number}
 */
var monkeyMove = function (n) {
  const MOD = 1000000007n;
  let base = 2n;
  let e = BigInt(n);
  let result = 1n;
  while (e > 0n) {
    if (e & 1n) result = (result * base) % MOD;
    base = (base * base) % MOD;
    e >>= 1n;
  }
  return Number((result - 2n + MOD) % MOD);
};

module.exports = { monkeyMove };
