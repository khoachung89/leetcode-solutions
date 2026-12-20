/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var subarraysWithKDistinct = function (nums, k) {
  // exactly(k) = atMost(k) - atMost(k - 1)
  return atMost(nums, k) - atMost(nums, k - 1);
};

/** Number of subarrays with at most k distinct values. */
function atMost(nums, k) {
  const count = new Map();
  let left = 0;
  let total = 0;
  for (let right = 0; right < nums.length; right++) {
    count.set(nums[right], (count.get(nums[right]) || 0) + 1);
    while (count.size > k) {
      // shrink until the window is valid again
      const y = nums[left++];
      const c = count.get(y) - 1;
      if (c === 0) count.delete(y);
      else count.set(y, c);
    }
    total += right - left + 1; // every start in [left, right] works for this end
  }
  return total;
}

module.exports = { subarraysWithKDistinct };
