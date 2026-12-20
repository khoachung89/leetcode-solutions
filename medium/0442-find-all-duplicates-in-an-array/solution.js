/**
 * @param {number[]} nums
 * @return {number[]}
 */
var findDuplicates = function (nums) {
  const result = [];
  for (const x of nums) {
    const v = Math.abs(x); // the value; its sign may have been flipped by an earlier mark
    if (nums[v - 1] < 0) result.push(v); // slot v - 1 already marked: v seen before
    else nums[v - 1] = -nums[v - 1];
  }
  return result;
};

module.exports = { findDuplicates };
