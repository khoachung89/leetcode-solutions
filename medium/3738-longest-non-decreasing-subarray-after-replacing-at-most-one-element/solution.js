/**
 * @param {number[]} nums
 * @return {number}
 */
var longestSubarray = function (nums) {
  const n = nums.length;
  if (n <= 2) return n;
  // left[i]: longest non-decreasing run ending at i; right[i]: starting at i
  const left = new Array(n).fill(1);
  const right = new Array(n).fill(1);
  for (let i = 1; i < n; i++) if (nums[i - 1] <= nums[i]) left[i] = left[i - 1] + 1;
  for (let i = n - 2; i >= 0; i--) if (nums[i] <= nums[i + 1]) right[i] = right[i + 1] + 1;
  let best = 0;
  for (const v of left) best = Math.max(best, v);
  for (let i = 0; i < n; i++) {
    // replace nums[i]: extend the run on its left or on its right by one cell
    if (i > 0) best = Math.max(best, left[i - 1] + 1);
    if (i < n - 1) best = Math.max(best, right[i + 1] + 1);
    // or bridge both runs when the neighbours already fit together
    if (i > 0 && i < n - 1 && nums[i - 1] <= nums[i + 1]) {
      best = Math.max(best, left[i - 1] + 1 + right[i + 1]);
    }
  }
  return best;
};

module.exports = { longestSubarray };
