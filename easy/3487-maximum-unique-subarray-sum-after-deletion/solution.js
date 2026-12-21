/**
 * @param {number[]} nums
 * @return {number}
 */
var maxSum = function (nums) {
  const positives = new Set(nums.filter((x) => x > 0));
  if (positives.size === 0) return nums.reduce((a, b) => Math.max(a, b)); // must keep one element: the largest
  let sum = 0;
  for (const x of positives) sum += x;
  return sum;
};

module.exports = { maxSum };
