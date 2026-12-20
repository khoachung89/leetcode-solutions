/**
 * @param {number[]} nums
 * @return {number}
 */
var sumOfPower = function (nums) {
  // Products reach 1e18, beyond double precision, so the arithmetic uses BigInt.
  const MOD = 1000000007n;
  const sorted = [...nums].sort((a, b) => a - b);
  let total = 0n;
  let s = 0n; // weighted sum of minima of groups formed from the earlier elements
  for (const v of sorted) {
    const x = BigInt(v);
    total = (total + ((x * x) % MOD) * ((s + x) % MOD)) % MOD;
    s = (2n * s + x) % MOD;
  }
  return Number(total);
};

module.exports = { sumOfPower };
