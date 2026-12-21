/**
 * @param {number[]} nums
 * @return {number}
 */
var specialTriplets = function (nums) {
  const MOD = 1000000007n;
  const right = new Map(), left = new Map();
  for (const x of nums) right.set(x, (right.get(x) || 0) + 1);
  let ans = 0n;
  for (const x of nums) {
    right.set(x, right.get(x) - 1); // x is now the middle element
    const a = left.get(2 * x) || 0, b = right.get(2 * x) || 0;
    if (a && b) ans += BigInt(a) * BigInt(b);
    left.set(x, (left.get(x) || 0) + 1);
  }
  return Number(ans % MOD);
};

module.exports = { specialTriplets };
