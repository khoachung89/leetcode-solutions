/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var minimumSubarrayLength = function (nums, k) {
  const n = nums.length;
  let best = n + 1;
  for (let i = 0; i < n; i++) {
    let acc = 0;
    // OR only grows as the subarray extends, so stop at the first hit
    for (let j = i; j < Math.min(n, i + best - 1); j++) {
      acc |= nums[j];
      if (acc >= k) {
        best = j - i + 1;
        break;
      }
    }
  }
  return best <= n ? best : -1;
};

module.exports = { minimumSubarrayLength };
