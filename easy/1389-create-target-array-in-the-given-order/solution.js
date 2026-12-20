/**
 * @param {number[]} nums
 * @param {number[]} index
 * @return {number[]}
 */
var createTargetArray = function (nums, index) {
  const target = [];
  for (let k = 0; k < nums.length; k++) {
    target.splice(index[k], 0, nums[k]); // insert, shifting the tail right
  }
  return target;
};

module.exports = { createTargetArray };
