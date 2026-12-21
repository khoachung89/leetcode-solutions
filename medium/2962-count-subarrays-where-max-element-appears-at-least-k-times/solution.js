/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var countSubarrays = function (nums, k) {
  let mx = -Infinity;
  for (const x of nums) if (x > mx) mx = x;
  let count = 0; // occurrences of mx inside nums[left..right]
  let left = 0;
  let total = 0;
  for (let right = 0; right < nums.length; right++) {
    if (nums[right] === mx) count++;
    // shrink until the window holds fewer than k copies of mx
    while (count >= k) {
      if (nums[left] === mx) count--;
      left++;
    }
    // every start in [0, left) gives a valid subarray ending at right
    total += left;
  }
  return total;
};

module.exports = { countSubarrays };
