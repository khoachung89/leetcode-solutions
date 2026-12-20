/**
 * @param {number[]} nums
 * @param {number} k
 * @return {boolean}
 */
var canPartitionKSubsets = function (nums, k) {
  const total = nums.reduce((a, b) => a + b, 0);
  if (total % k) return false;
  const target = total / k;
  const sorted = [...nums].sort((a, b) => a - b);
  const n = sorted.length;
  if (sorted[n - 1] > target) return false;
  // fill[mask]: with the numbers in mask placed (buckets filled in order),
  // how full the current bucket is; -1 = this set cannot be reached.
  // The value is fixed by the set alone: sum(mask) % target.
  const fill = new Int32Array(1 << n).fill(-1);
  fill[0] = 0;
  for (let mask = 0; mask < 1 << n; mask++) {
    if (fill[mask] < 0) continue;
    const room = target - fill[mask];
    for (let i = 0; i < n; i++) {
      if ((mask >> i) & 1) continue;
      if (sorted[i] > room) break; // sorted: every later number is too big as well
      const nxt = mask | (1 << i);
      if (fill[nxt] < 0) fill[nxt] = (fill[mask] + sorted[i]) % target; // full bucket wraps to 0
    }
  }
  return fill[(1 << n) - 1] === 0;
};

module.exports = { canPartitionKSubsets };
