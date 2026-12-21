/**
 * @param {number[]} nums
 * @param {number[]} target
 * @return {number}
 */
var minOperations = function (nums, target) {
  const wrong = new Set();
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] !== target[i]) wrong.add(nums[i]);
  }
  return wrong.size;
};

module.exports = { minOperations };
