/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var numSubarrayProductLessThanK = function (nums, k) {
  if (k <= 1) return 0; // every product is at least 1, so nothing is below k
  let prod = 1;
  let left = 0;
  let count = 0;
  for (let right = 0; right < nums.length; right++) {
    prod *= nums[right];
    while (prod >= k) prod /= nums[left++]; // shrink until the window's product fits again
    count += right - left + 1; // every subarray ending at right and starting in [left, right]
  }
  return count;
};

module.exports = { numSubarrayProductLessThanK };
