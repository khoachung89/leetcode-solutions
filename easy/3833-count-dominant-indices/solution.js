/**
 * @param {number[]} nums
 * @return {number}
 */
var dominantIndices = function (nums) {
  const n = nums.length;
  let suffix = 0, count = 0; // suffix = sum of nums[i + 1 ..]
  for (let i = n - 1; i >= 0; i--) {
    const cnt = n - 1 - i;
    if (cnt > 0 && nums[i] * cnt > suffix) count++; // nums[i] > suffix / cnt
    suffix += nums[i];
  }
  return count;
};

module.exports = { dominantIndices };
