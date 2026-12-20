/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var waysToPartition = function (nums, k) {
  const n = nums.length;
  const total = nums.reduce((a, b) => a + b, 0);
  // gaps[p - 1] = left sum - right sum for the pivot before index p (p = 1..n-1)
  const gaps = [];
  let run = 0;
  for (let p = 1; p < n; p++) {
    run += nums[p - 1];
    gaps.push(2 * run - total);
  }

  const before = new Map(); // pivots p <= j: the changed index is on the right side
  const after = new Map(); // pivots p > j: the changed index is on the left side
  const bump = (m, key, by) => m.set(key, (m.get(key) || 0) + by);
  let best = 0;
  for (const g of gaps) {
    bump(after, g, 1);
    if (g === 0) best++; // change nothing
  }
  for (let j = 0; j < n; j++) {
    const d = k - nums[j];
    best = Math.max(best, (before.get(d) || 0) + (after.get(-d) || 0));
    if (j + 1 < n) {
      // pivot j + 1 moves from "after" to "before"
      bump(after, gaps[j], -1);
      bump(before, gaps[j], 1);
    }
  }
  return best;
};

module.exports = { waysToPartition };
