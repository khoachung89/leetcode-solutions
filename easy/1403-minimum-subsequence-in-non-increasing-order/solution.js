/**
 * @param {number[]} nums
 * @return {number[]}
 */
var minSubsequence = function (nums) {
  const sorted = [...nums].sort((a, b) => b - a);
  const total = nums.reduce((s, x) => s + x, 0);
  let taken = 0;
  const result = [];
  for (const x of sorted) {
    result.push(x);
    taken += x;
    if (taken > total - taken) break;
  }
  return result;
};

module.exports = { minSubsequence };
