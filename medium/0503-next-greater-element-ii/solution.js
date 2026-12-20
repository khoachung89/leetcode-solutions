/**
 * @param {number[]} nums
 * @return {number[]}
 */
var nextGreaterElements = function (nums) {
  // Walk the array twice (index i % n) so every element also sees the ones
  // before it. The stack holds indices still waiting for a greater value,
  // their values decreasing from bottom to top.
  const n = nums.length;
  const result = new Array(n).fill(-1);
  const stack = [];
  for (let i = 0; i < 2 * n; i++) {
    const x = nums[i % n];
    while (stack.length && nums[stack[stack.length - 1]] < x) result[stack.pop()] = x;
    if (i < n) stack.push(i); // the second pass only answers, never waits
  }
  return result;
};

module.exports = { nextGreaterElements };
