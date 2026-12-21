const MOD = 1000000007n;

function powMod(base, exp) {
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
 * @param {number[]} nums
 * @return {number}
 */
var sumDecoded = function (nums) {
  let total = 0n;
  for (const v of nums) {
    const width = v % 10;
    const digits = String((v - width) / 10); // exact: v < 1e15 < 2^53
    const x = BigInt(digits.slice(0, width));
    const y = BigInt(digits.slice(width));
    total = (total + powMod(x, y)) % MOD;
  }
  return Number(total);
};

module.exports = { sumDecoded };
