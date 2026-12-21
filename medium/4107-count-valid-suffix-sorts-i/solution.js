/**
 * @param {number[]} nums
 * @param {number[]} target
 * @return {number}
 */
var countSuffix = function (nums, target) {
  const n = nums.length;
  const cnt = new Map();
  for (let i = 0; i < n; i++) {
    cnt.set(nums[i], (cnt.get(nums[i]) || 0) + 1);
    cnt.set(target[i], (cnt.get(target[i]) || 0) - 1);
  }
  for (const v of cnt.values()) if (v !== 0) return 0;
  let lcp = 0;
  while (lcp < n && nums[lcp] === target[lcp]) lcp++;
  const hi = Math.min(lcp, n - 1);
  let lo = n - 1;
  while (lo > 0 && target[lo - 1] >= target[lo]) lo--;
  return Math.max(0, hi - lo + 1);
};

module.exports = { countSuffix };
