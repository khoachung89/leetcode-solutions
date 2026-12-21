/**
 * @param {number[]} nums
 * @return {number}
 */
var maximumScore = function (nums) {
  const n = nums.length;
  // suffixMin[i] = min(nums[i..])
  const suffixMin = nums.slice();
  for (let i = n - 2; i >= 0; i--) suffixMin[i] = Math.min(nums[i], suffixMin[i + 1]);
  let best = -Infinity;
  let prefix = 0;
  for (let i = 0; i < n - 1; i++) {
    prefix += nums[i];
    best = Math.max(best, prefix - suffixMin[i + 1]);
  }
  return best;
};

module.exports = { maximumScore };
