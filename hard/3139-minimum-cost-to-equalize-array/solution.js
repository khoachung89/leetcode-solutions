/**
 * @param {number[]} nums
 * @param {number} cost1
 * @param {number} cost2
 * @return {number}
 */
var minCostToEqualizeArray = function (nums, cost1, cost2) {
  // Counts stay below 2^53; costs may not, so they use BigInt.
  const MOD = 1000000007n;
  const n = nums.length;
  let lo = Infinity, hi = -Infinity, total = 0;
  for (const x of nums) {
    if (x < lo) lo = x;
    if (x > hi) hi = x;
    total += x;
  }
  const base = n * hi - total;
  const c1 = BigInt(cost1), c2 = BigInt(cost2);
  if (2 * cost1 <= cost2 || n <= 2) return Number((BigInt(base) * c1) % MOD);

  let best = -1n;
  for (let target = hi; target <= 2 * hi; target++) {
    const need = base + n * (target - hi);
    const gap = target - lo;
    const rest = need - gap;
    let cost;
    if (gap <= rest) cost = BigInt(Math.floor(need / 2)) * c2 + BigInt(need % 2) * c1;
    else cost = BigInt(rest) * c2 + BigInt(gap - rest) * c1;
    if (best < 0n || cost < best) best = cost;
  }
  return Number(best % MOD);
};

module.exports = { minCostToEqualizeArray };
