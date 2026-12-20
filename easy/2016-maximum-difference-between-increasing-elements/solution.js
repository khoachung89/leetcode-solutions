/**
 * @param {number[]} nums
 * @return {number}
 */
var maximumDifference = function (nums) {
  let best = -1;
  let lowest = nums[0]; // smallest value seen to the left
  for (let i = 1; i < nums.length; i++) {
    const x = nums[i];
    if (x > lowest) best = Math.max(best, x - lowest);
    else lowest = x;
  }
  return best;
};

module.exports = { maximumDifference };
