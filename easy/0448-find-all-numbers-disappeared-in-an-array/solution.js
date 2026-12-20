/**
 * @param {number[]} nums
 * @return {number[]}
 */
var findDisappearedNumbers = function (nums) {
  // Value v marks slot v - 1 by making it negative; the array itself is the "seen" set.
  for (const x of nums) {
    const i = Math.abs(x) - 1;
    if (nums[i] > 0) nums[i] = -nums[i];
  }
  // Slots still positive belong to values that never appeared.
  const result = [];
  for (let i = 0; i < nums.length; i++) if (nums[i] > 0) result.push(i + 1);
  return result;
};

module.exports = { findDisappearedNumbers };
