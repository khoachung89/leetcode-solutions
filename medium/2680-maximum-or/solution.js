/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var maximumOr = function (nums, k) {
  // Shifted values exceed 32 bits, so the bitwise work uses BigInt.
  const n = nums.length;
  const big = nums.map(BigInt);
  const shift = BigInt(k);
  const suffix = new Array(n + 1).fill(0n); // suffix[i] = OR of nums[i:]
  for (let i = n - 1; i >= 0; i--) suffix[i] = suffix[i + 1] | big[i];
  let best = 0n;
  let prefix = 0n; // OR of nums[:i]
  for (let i = 0; i < n; i++) {
    // Spend all k doublings on nums[i].
    const v = prefix | (big[i] << shift) | suffix[i + 1];
    if (v > best) best = v;
    prefix |= big[i];
  }
  return Number(best);
};

module.exports = { maximumOr };
