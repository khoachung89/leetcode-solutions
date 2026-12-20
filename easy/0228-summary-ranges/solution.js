/**
 * @param {number[]} nums
 * @return {string[]}
 */
var summaryRanges = function (nums) {
  const result = [];
  const n = nums.length;
  let i = 0;
  while (i < n) {
    const start = i;
    // Extend the run while the next value is exactly one more.
    while (i + 1 < n && nums[i + 1] === nums[i] + 1) i++;
    result.push(start === i ? `${nums[i]}` : `${nums[start]}->${nums[i]}`);
    i++;
  }
  return result;
};

module.exports = { summaryRanges };
