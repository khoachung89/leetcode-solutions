const MOD = 1000000007n;

function power(base, exp) {
  let result = 1n;
  base %= MOD;
  while (exp > 0n) {
    if (exp & 1n) result = (result * base) % MOD;
    base = (base * base) % MOD;
    exp >>= 1n;
  }
  return result;
}

/**
 * @param {number} n
 * @return {number}
 */
var countGoodNumbers = function (n) {
  const big = BigInt(n);
  const evenPositions = (big + 1n) / 2n; // 5 choices each
  const oddPositions = big / 2n; // 4 choices each
  return Number((power(5n, evenPositions) * power(4n, oddPositions)) % MOD);
};

module.exports = { countGoodNumbers };
