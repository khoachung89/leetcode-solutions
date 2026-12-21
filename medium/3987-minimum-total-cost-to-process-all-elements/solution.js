/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var minimumCost = function (nums, k) {
  const MOD = 1000000007n;
  // The run needs exactly ceil(total / k) - 1 operations, costing 1 + 2 + ... + t.
  let total = 0n;
  for (const v of nums) total += BigInt(v);
  const K = BigInt(k);
  const t = (total + K - 1n) / K - 1n;
  return Number(((t * (t + 1n)) / 2n) % MOD);
};

module.exports = { minimumCost };
