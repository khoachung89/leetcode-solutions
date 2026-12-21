/**
 * @param {number[]} nums
 * @return {number}
 */
var sortPermutation = function (nums) {
  let k = -1; // all bits set
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] !== i) k &= nums[i];
  }
  return k === -1 ? 0 : k;
};

module.exports = { sortPermutation };
