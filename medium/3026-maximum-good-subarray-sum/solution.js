/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var maximumSubarraySum = function (nums, k) {
  // For each value, the smallest prefix sum just before an occurrence of it.
  const minBefore = new Map();
  let prefix = 0;
  let best = -Infinity;
  for (const v of nums) {
    const seen = minBefore.get(v);
    if (seen === undefined || prefix < seen) minBefore.set(v, prefix);
    prefix += v; // sum of nums[0..j]
    for (const start of [v - k, v + k]) {
      // values allowed at the left end
      const low = minBefore.get(start);
      if (low !== undefined) best = Math.max(best, prefix - low);
    }
  }
  return best === -Infinity ? 0 : best;
};

module.exports = { maximumSubarraySum };
