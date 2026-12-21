/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var sumOfGoodNumbers = function (nums, k) {
  const n = nums.length;
  let total = 0;
  for (let i = 0; i < n; i++) {
    const x = nums[i];
    if ((i - k < 0 || x > nums[i - k]) && (i + k >= n || x > nums[i + k])) total += x;
  }
  return total;
};

module.exports = { sumOfGoodNumbers };
