/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
var mostCompetitive = function (nums, k) {
  const n = nums.length;
  const stack = [];
  for (let i = 0; i < n; i++) {
    const x = nums[i];
    // Drop a larger value on top as long as enough elements remain to reach length k.
    while (stack.length && stack[stack.length - 1] > x && stack.length - 1 + (n - i) >= k) stack.pop();
    if (stack.length < k) stack.push(x);
  }
  return stack;
};

module.exports = { mostCompetitive };
