/**
 * @param {number[]} nums
 * @param {number} m
 * @return {boolean}
 */
var canSplitArray = function (nums, m) {
  // Arrays of length 1 or 2 always split into single elements.
  if (nums.length <= 2) return true;
  // Otherwise some adjacent pair must survive as the last piece of length 2.
  for (let i = 0; i + 1 < nums.length; i++) {
    if (nums[i] + nums[i + 1] >= m) return true;
  }
  return false;
};

module.exports = { canSplitArray };
