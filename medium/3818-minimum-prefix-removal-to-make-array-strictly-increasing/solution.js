/**
 * @param {number[]} nums
 * @return {number}
 */
var minimumPrefixLength = function (nums) {
  let i = nums.length - 1;
  while (i > 0 && nums[i - 1] < nums[i]) i--;
  return i;
};

module.exports = { minimumPrefixLength };
