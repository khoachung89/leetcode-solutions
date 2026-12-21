/**
 * @param {number} n
 * @param {number} target
 * @return {number}
 */
var minimumPossibleSum = function (n, target) {
  const MOD = 1000000007n;
  // 1..m are safe together: two of them never reach target (m = target // 2).
  const m = BigInt(Math.min(n, Math.floor(target / 2)));
  const rest = BigInt(n) - m;
  const t = BigInt(target);
  // The remaining values are target, target + 1, ..., target + rest - 1.
  const total = (m * (m + 1n)) / 2n + rest * t + (rest * (rest - 1n)) / 2n;
  return Number(total % MOD);
};

module.exports = { minimumPossibleSum };
