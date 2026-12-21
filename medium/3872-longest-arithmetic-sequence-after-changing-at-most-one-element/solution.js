/**
 * @param {number[]} nums
 * @return {number}
 */
var longestArithmetic = function (nums) {
  const n = nums.length;
  // left[i]: longest arithmetic run ending at i; right[i]: starting at i
  const left = new Array(n).fill(1);
  const right = new Array(n).fill(1);
  for (let i = 1; i < n; i++) {
    left[i] = i >= 2 && nums[i] - nums[i - 1] === nums[i - 1] - nums[i - 2] ? left[i - 1] + 1 : 2;
  }
  for (let i = n - 2; i >= 0; i--) {
    right[i] = i + 2 < n && nums[i + 1] - nums[i] === nums[i + 2] - nums[i + 1] ? right[i + 1] + 1 : 2;
  }
  let best = 0;
  for (let i = 0; i < n; i++) {
    // change the neighbour just after (or before) a run to extend it by one
    best = Math.max(best, left[i] + (i + 1 < n ? 1 : 0), right[i] + (i > 0 ? 1 : 0));
  }
  for (let i = 1; i < n - 1; i++) {
    // change nums[i] itself so that it bridges the runs on both sides
    const gap = nums[i + 1] - nums[i - 1];
    if (gap % 2 !== 0) continue;
    const d = gap / 2;
    const l = i >= 2 && nums[i - 1] - nums[i - 2] === d ? left[i - 1] : 1;
    const r = i + 2 < n && nums[i + 2] - nums[i + 1] === d ? right[i + 1] : 1;
    best = Math.max(best, l + 1 + r);
  }
  return Math.min(best, n);
};

module.exports = { longestArithmetic };
