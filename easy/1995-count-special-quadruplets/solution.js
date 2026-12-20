/**
 * @param {number[]} nums
 * @return {number}
 */
var countQuadruplets = function (nums) {
  // rewrite a + b + c == d as a + b == d - c and fix the split point b
  const n = nums.length;
  const diff = new Map(); // counts of nums[d] - nums[c] for b < c < d
  let total = 0;
  for (let b = n - 3; b >= 1; b--) {
    const c = b + 1;
    for (let d = c + 1; d < n; d++) {
      const key = nums[d] - nums[c];
      diff.set(key, (diff.get(key) || 0) + 1);
    }
    for (let a = 0; a < b; a++) total += diff.get(nums[a] + nums[b]) || 0;
  }
  return total;
};

module.exports = { countQuadruplets };
