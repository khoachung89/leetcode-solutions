/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var subarraySum = function (nums, k) {
  const seen = new Map([[0, 1]]); // prefix sum -> how many prefixes have it (the empty prefix is 0)
  let prefix = 0;
  let count = 0;
  for (const x of nums) {
    prefix += x;
    // A subarray ending here sums to k when an earlier prefix equals prefix - k.
    count += seen.get(prefix - k) || 0;
    seen.set(prefix, (seen.get(prefix) || 0) + 1);
  }
  return count;
};

module.exports = { subarraySum };
