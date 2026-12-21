/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var missingMultiple = function (nums, k) {
  const seen = new Set(nums);
  let m = k;
  while (seen.has(m)) m += k; // at most nums.length + 1 steps
  return m;
};

module.exports = { missingMultiple };
