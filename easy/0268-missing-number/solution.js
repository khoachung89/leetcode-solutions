/**
 * @param {number[]} nums
 * @return {number}
 */
var missingNumber = function (nums) {
  // XOR every index 0..n and every value: all present numbers cancel out.
  let missing = nums.length;
  for (let i = 0; i < nums.length; i++) missing ^= i ^ nums[i];
  return missing;
};

module.exports = { missingNumber };
