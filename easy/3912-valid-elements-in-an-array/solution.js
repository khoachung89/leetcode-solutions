/**
 * @param {number[]} nums
 * @return {number[]}
 */
var findValidElements = function (nums) {
  const n = nums.length;
  // rightMax[i]: largest value strictly to the right of i (0 when none; values are >= 1)
  const rightMax = new Array(n).fill(0);
  for (let i = n - 2; i >= 0; i--) rightMax[i] = Math.max(rightMax[i + 1], nums[i + 1]);
  const result = [];
  let leftMax = 0; // largest value strictly to the left
  for (let i = 0; i < n; i++) {
    const v = nums[i];
    if (i === 0 || i === n - 1 || v > leftMax || v > rightMax[i]) result.push(v);
    leftMax = Math.max(leftMax, v);
  }
  return result;
};

module.exports = { findValidElements };
