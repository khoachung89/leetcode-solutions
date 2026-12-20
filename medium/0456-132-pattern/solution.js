/**
 * @param {number[]} nums
 * @return {boolean}
 */
var find132pattern = function (nums) {
  // Scan from the right. `third` is the best "2" found so far: the largest value that has a
  // larger value (a "3") to its left. The stack keeps "3" candidates in decreasing order.
  let third = -Infinity;
  const stack = [];
  for (let i = nums.length - 1; i >= 0; i--) {
    const x = nums[i];
    if (x < third) return true; // x is a "1" smaller than a valid "2"
    while (stack.length && stack[stack.length - 1] < x) third = stack.pop(); // x can be the "3"
    stack.push(x);
  }
  return false;
};

module.exports = { find132pattern };
