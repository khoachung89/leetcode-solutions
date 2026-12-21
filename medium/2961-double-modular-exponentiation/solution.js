function powMod(base, exp, mod) {
  // fast exponentiation; all intermediate values stay below 10^6
  let result = 1 % mod;
  base %= mod;
  while (exp > 0) {
    if (exp & 1) result = (result * base) % mod;
    base = (base * base) % mod;
    exp >>= 1;
  }
  return result;
}

/**
 * @param {number[][]} variables
 * @param {number} target
 * @return {number[]}
 */
var getGoodIndices = function (variables, target) {
  const good = [];
  for (let i = 0; i < variables.length; i++) {
    const [a, b, c, m] = variables[i];
    const inner = powMod(a, b, 10); // last digit of a^b
    if (powMod(inner, c, m) === target) good.push(i);
  }
  return good;
};

module.exports = { getGoodIndices };
