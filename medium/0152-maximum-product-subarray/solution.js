/**
 * @param {number[]} nums
 * @return {number}
 */
var maxProduct = function (nums) {
  let best = nums[0];
  let curMax = nums[0];
  let curMin = nums[0];
  for (let i = 1; i < nums.length; i++) {
    const x = nums[i];
    if (x < 0) [curMax, curMin] = [curMin, curMax]; // a negative swaps the roles
    curMax = Math.max(x, curMax * x);
    curMin = Math.min(x, curMin * x);
    best = Math.max(best, curMax);
  }
  return best === 0 ? 0 : best; // avoid -0
};

module.exports = { maxProduct };
