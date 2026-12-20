/**
 * @param {number[]} nums
 * @return {number}
 */
var waysToSplit = function (nums) {
  const MOD = 1_000_000_007;
  const n = nums.length;
  const pre = new Array(n + 1).fill(0);
  for (let i = 0; i < n; i++) pre[i + 1] = pre[i] + nums[i];
  const total = pre[n];
  let ways = 0;
  let lo = 0;
  let hi = 0; // range [lo, hi) of valid cut points j for the current i
  // left = pre[i], mid = pre[j] - pre[i], right = total - pre[j], 1 <= i < j < n
  for (let i = 1; i < n - 1; i++) {
    if (3 * pre[i] > total) break; // left part already exceeds a third
    lo = Math.max(lo, i + 1);
    while (lo < n && pre[lo] < 2 * pre[i]) lo++; // need mid >= left
    hi = Math.max(hi, lo);
    while (hi < n && 2 * pre[hi] <= total + pre[i]) hi++; // need mid <= right
    ways += hi - lo;
  }
  return ways % MOD;
};

module.exports = { waysToSplit };
