/**
 * @param {number[]} nums
 * @return {number}
 */
var minSwaps = function (nums) {
  const n = nums.length;
  let k = 0;
  for (const x of nums) k += x;
  if (k === 0) return 0;
  let ones = 0;
  for (let i = 0; i < k; i++) ones += nums[i];
  let best = ones;
  for (let start = 1; start < n; start++) {
    ones += nums[(start + k - 1) % n] - nums[start - 1];
    best = Math.max(best, ones);
  }
  return k - best;
};

module.exports = { minSwaps };
