/**
 * @param {number[]} nums
 * @return {number}
 */
var minMergedInteger = function (nums) {
  let best = Infinity;
  for (let i = 0; i < nums.length; i += 2) {
    best = Math.min(best, Number(String(nums[i]) + String(nums[i + 1])));
  }
  return best;
};

module.exports = { minMergedInteger };
