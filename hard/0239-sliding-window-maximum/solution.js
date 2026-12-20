/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
var maxSlidingWindow = function (nums, k) {
  // Deque of indices stored in an array; live part is dq[head..dq.length-1].
  // Their values are strictly decreasing front to back.
  const dq = [];
  let head = 0;
  const result = [];
  for (let i = 0; i < nums.length; i++) {
    // Drop smaller-or-equal values from the back: they can never be a maximum again.
    while (dq.length > head && nums[dq[dq.length - 1]] <= nums[i]) dq.pop();
    dq.push(i);
    // Drop the front index once it has slid out of the window [i - k + 1, i].
    if (dq[head] <= i - k) head++;
    if (i >= k - 1) result.push(nums[dq[head]]);
  }
  return result;
};

module.exports = { maxSlidingWindow };
