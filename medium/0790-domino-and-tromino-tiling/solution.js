/**
 * @param {number} n
 * @return {number}
 */
var numTilings = function (n) {
  const MOD = 1000000007;
  // f(i) = ways to tile a full 2 x i board; f(i) = 2 f(i-1) + f(i-3)
  if (n <= 2) return [1, 1, 2][n];
  let a = 1,
    b = 1,
    c = 2; // f(0), f(1), f(2)
  for (let i = 3; i <= n; i++) {
    const d = (2 * c + a) % MOD;
    a = b;
    b = c;
    c = d;
  }
  return c;
};

module.exports = { numTilings };
