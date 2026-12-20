/**
 * @param {number[]} nums
 * @param {number} left
 * @param {number} right
 * @return {number}
 */
var numSubarrayBoundedMax = function (nums, left, right) {
  let lastBig = -1; // last index with a value > right (no subarray may contain it)
  let lastIn = -1; // last index with a value in [left, right]
  let total = 0;
  for (let j = 0; j < nums.length; j++) {
    if (nums[j] > right) lastBig = j;
    if (nums[j] >= left) lastIn = j;
    // subarrays ending at j that start after lastBig and reach back to lastIn
    total += lastIn - lastBig;
  }
  return total;
};

module.exports = { numSubarrayBoundedMax };
