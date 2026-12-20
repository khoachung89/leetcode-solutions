/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var countSubarrays = function (nums, k) {
  // sums stay below 1e10 and scores below about 1e15, so doubles are exact
  let total = 0, left = 0, count = 0;
  for (let right = 0; right < nums.length; right++) {
    total += nums[right];
    while (left <= right && total * (right - left + 1) >= k) {
      total -= nums[left];
      left++;
    }
    count += right - left + 1;
  }
  return count;
};

module.exports = { countSubarrays };
