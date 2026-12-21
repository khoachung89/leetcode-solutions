/**
 * @param {number[]} nums
 * @return {number}
 */
var longestSubsequence = function (nums) {
  let total = 0;
  for (const x of nums) total ^= x;
  if (total !== 0) return nums.length; // the whole array already works
  if (nums.every((x) => x === 0)) return 0; // every subsequence XORs to 0
  return nums.length - 1; // drop one non-zero element
};

module.exports = { longestSubsequence };
