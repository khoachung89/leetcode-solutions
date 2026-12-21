/**
 * @param {number[]} nums
 * @param {number[]} colors
 * @return {number}
 */
var rob = function (nums, colors) {
  let take = nums[0], skip = 0; // best with house i robbed / not robbed
  for (let i = 1; i < nums.length; i++) {
    const newTake = nums[i] + (colors[i] !== colors[i - 1] ? Math.max(take, skip) : skip);
    skip = Math.max(take, skip);
    take = newTake;
  }
  return Math.max(take, skip);
};

module.exports = { rob };
