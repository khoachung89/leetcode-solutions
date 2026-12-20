/**
 * @param {number[]} nums
 * @return {number}
 */
var maxWidthRamp = function (nums) {
  // Only indexes that are new minimums (from the left) can be the best start.
  const stack = []; // indexes with strictly decreasing values
  for (let i = 0; i < nums.length; i++) {
    if (!stack.length || nums[i] < nums[stack[stack.length - 1]]) stack.push(i);
  }
  let best = 0;
  // Scan ends from the right; each start popped has found its farthest end.
  for (let j = nums.length - 1; j >= 0; j--) {
    while (stack.length && nums[stack[stack.length - 1]] <= nums[j]) {
      best = Math.max(best, j - stack.pop());
    }
  }
  return best;
};

module.exports = { maxWidthRamp };
