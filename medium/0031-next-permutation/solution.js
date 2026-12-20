/**
 * @param {number[]} nums
 * @return {void} Do not return anything, modify nums in-place instead.
 */
var nextPermutation = function (nums) {
  const n = nums.length;
  // 1. find the rightmost i with nums[i] < nums[i + 1]
  let i = n - 2;
  while (i >= 0 && nums[i] >= nums[i + 1]) i--;
  if (i >= 0) {
    // 2. swap it with the rightmost value bigger than it
    let j = n - 1;
    while (nums[j] <= nums[i]) j--;
    [nums[i], nums[j]] = [nums[j], nums[i]];
  }
  // 3. the suffix is descending; reverse it to make it ascending
  for (let lo = i + 1, hi = n - 1; lo < hi; lo++, hi--) {
    [nums[lo], nums[hi]] = [nums[hi], nums[lo]];
  }
};

module.exports = { nextPermutation };
