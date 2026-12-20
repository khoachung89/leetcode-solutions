/**
 * @param {number[]} nums
 * @param {number} numSlots
 * @return {number}
 */
var maximumANDSum = function (nums, numSlots) {
  // Each slot has two seats: seat j belongs to slot (j >> 1) + 1.
  // dp[mask] = best sum after placing nums[0 .. popcount(mask) - 1] into the seats in mask.
  const seats = 2 * numSlots;
  const n = nums.length;
  const dp = new Int32Array(1 << seats).fill(-1);
  dp[0] = 0;
  let best = 0;
  for (let mask = 0; mask < 1 << seats; mask++) {
    if (dp[mask] < 0) continue;
    let c = 0;
    for (let m = mask; m; m &= m - 1) c++;
    if (c === n) {
      best = Math.max(best, dp[mask]);
      continue;
    }
    for (let j = 0; j < seats; j++) {
      if (mask & (1 << j)) continue;
      const nxt = mask | (1 << j);
      const val = dp[mask] + (nums[c] & ((j >> 1) + 1));
      if (val > dp[nxt]) dp[nxt] = val;
    }
  }
  return best;
};

module.exports = { maximumANDSum };
