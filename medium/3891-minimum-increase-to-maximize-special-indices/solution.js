/**
 * @param {number[]} nums
 * @return {number}
 */
var minIncrease = function (nums) {
  const n = nums.length;
  const cost = (i) => Math.max(0, Math.max(nums[i - 1], nums[i + 1]) + 1 - nums[i]);
  if (n % 2 === 1) {
    // the only way to reach (n - 1) / 2 peaks: every odd index
    let sum = 0;
    for (let i = 1; i < n - 1; i += 2) sum += cost(i);
    return sum;
  }
  // even n: (n - 2) / 2 peaks; odd indices up to 2t - 1, then even ones from 2t + 2
  const m = (n - 2) / 2;
  let suffix = 0;
  for (let i = 2; i < n - 1; i += 2) suffix += cost(i); // t = 0: all even indices
  let best = suffix, prefix = 0;
  for (let t = 1; t <= m; t++) {
    prefix += cost(2 * t - 1);
    suffix -= cost(2 * t);
    best = Math.min(best, prefix + suffix);
  }
  return best;
};

module.exports = { minIncrease };
