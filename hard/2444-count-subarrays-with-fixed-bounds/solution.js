/**
 * @param {number[]} nums
 * @param {number} minK
 * @param {number} maxK
 * @return {number}
 */
var countSubarrays = function (nums, minK, maxK) {
  let bad = -1;
  let lastMin = -1;
  let lastMax = -1;
  let count = 0;
  for (let i = 0; i < nums.length; i++) {
    const x = nums[i];
    if (x < minK || x > maxK) bad = i; // no valid subarray may contain i
    if (x === minK) lastMin = i;
    if (x === maxK) lastMax = i;
    // Valid subarrays ending at i start after `bad` and at or before
    // both the latest minK and the latest maxK.
    count += Math.max(0, Math.min(lastMin, lastMax) - bad);
  }
  return count;
};

module.exports = { countSubarrays };
