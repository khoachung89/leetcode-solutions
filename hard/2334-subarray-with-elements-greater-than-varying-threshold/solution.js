/**
 * @param {number[]} nums
 * @param {number} threshold
 * @return {number}
 */
var validSubarraySize = function (nums, threshold) {
  const n = nums.length;
  const left = new Array(n).fill(-1); // nearest smaller value on the left
  const right = new Array(n).fill(n); // nearest smaller value on the right
  const stack = [];
  for (let i = 0; i < n; i++) {
    while (stack.length && nums[stack[stack.length - 1]] > nums[i]) right[stack.pop()] = i;
    left[i] = stack.length ? stack[stack.length - 1] : -1;
    stack.push(i);
  }
  for (let i = 0; i < n; i++) {
    const k = right[i] - left[i] - 1; // widest window where nums[i] is the minimum
    if (nums[i] * k > threshold) return k; // nums[i] > threshold / k, without division
  }
  return -1;
};

module.exports = { validSubarraySize };
