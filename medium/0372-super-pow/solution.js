const MOD = 1337;

// base^exp mod 1337 for a small exponent (a single digit or 10).
function powMod(base, exp) {
  let result = 1;
  for (let i = 0; i < exp; i++) result = (result * base) % MOD;
  return result;
}

/**
 * @param {number} a
 * @param {number[]} b
 * @return {number}
 */
var superPow = function (a, b) {
  a %= MOD;
  let result = 1;
  // a^(10*rest + d) = (a^rest)^10 * a^d, read the exponent's digits left to right.
  for (const d of b) result = (powMod(result, 10) * powMod(a, d)) % MOD;
  return result;
};

module.exports = { superPow };
