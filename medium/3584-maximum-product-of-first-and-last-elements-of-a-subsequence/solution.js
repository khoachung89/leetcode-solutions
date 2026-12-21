/**
 * @param {number[]} nums
 * @param {number} m
 * @return {number}
 */
var maximumProduct = function (nums, m) {
  let best = -Infinity;
  let lo = nums[0], hi = nums[0]; // min and max of nums[0..j-m+1]
  for (let j = m - 1; j < nums.length; j++) {
    const i = j - m + 1;
    lo = Math.min(lo, nums[i]);
    hi = Math.max(hi, nums[i]);
    best = Math.max(best, nums[j] * lo, nums[j] * hi);
  }
  return best;
};

module.exports = { maximumProduct };
