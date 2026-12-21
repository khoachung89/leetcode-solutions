/**
 * @param {number[]} nums
 * @return {boolean}
 */
var isTrionic = function (nums) {
  const n = nums.length;
  let i = 0;
  while (i + 1 < n && nums[i] < nums[i + 1]) i++;
  const p = i;
  while (i + 1 < n && nums[i] > nums[i + 1]) i++;
  const q = i;
  while (i + 1 < n && nums[i] < nums[i + 1]) i++;
  return p > 0 && q > p && q < n - 1 && i === n - 1;
};

module.exports = { isTrionic };
