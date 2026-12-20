/**
 * @param {number[]} nums
 * @return {number[]}
 */
var sortArrayByParityII = function (nums) {
  // i walks the even indexes, j the odd ones. An odd value at an even index is always
  // matched by an even value at some odd index, so swapping them fixes both.
  let j = 1;
  for (let i = 0; i < nums.length; i += 2) {
    if (nums[i] % 2 === 1) {
      while (nums[j] % 2 === 1) j += 2;
      [nums[i], nums[j]] = [nums[j], nums[i]];
    }
  }
  return nums;
};

module.exports = { sortArrayByParityII };
