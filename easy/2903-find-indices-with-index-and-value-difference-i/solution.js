/**
 * @param {number[]} nums
 * @param {number} indexDifference
 * @param {number} valueDifference
 * @return {number[]}
 */
var findIndices = function (nums, indexDifference, valueDifference) {
  let lo = 0; // index of the smallest value among nums[0..j - indexDifference]
  let hi = 0; // index of the largest value among nums[0..j - indexDifference]
  for (let j = indexDifference; j < nums.length; j++) {
    const i = j - indexDifference;
    if (nums[i] < nums[lo]) lo = i;
    if (nums[i] > nums[hi]) hi = i;
    if (nums[j] - nums[lo] >= valueDifference) return [lo, j];
    if (nums[hi] - nums[j] >= valueDifference) return [hi, j];
  }
  return [-1, -1];
};

module.exports = { findIndices };
