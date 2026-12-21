/**
 * @param {number} a
 * @param {number} b
 * @param {number} n
 * @return {number}
 */
var maximumXorProduct = function (a, b, n) {
  // Values reach 2^50, past 32-bit bit operations and exact products, so use BigInt.
  const MOD = 1000000007n;
  const A = BigInt(a), B = BigInt(b), N = BigInt(n);
  // Bits at position n and above cannot be changed by x.
  let ax = (A >> N) << N;
  let bx = (B >> N) << N;
  for (let i = N - 1n; i >= 0n; i--) {
    const abit = (A >> i) & 1n, bbit = (B >> i) & 1n;
    const bit = 1n << i;
    if (abit === bbit) {
      // x can make this bit 1 in both numbers.
      ax |= bit;
      bx |= bit;
    } else if (ax > bx) {
      // Exactly one of them gets the bit; give it to the smaller one.
      bx |= bit;
    } else {
      ax |= bit;
    }
  }
  return Number(((ax % MOD) * (bx % MOD)) % MOD);
};

module.exports = { maximumXorProduct };
