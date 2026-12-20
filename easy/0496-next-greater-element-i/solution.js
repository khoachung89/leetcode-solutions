/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number[]}
 */
var nextGreaterElement = function (nums1, nums2) {
  const next = new Map();
  const stack = []; // values still waiting for a greater one, decreasing from bottom to top
  for (const x of nums2) {
    while (stack.length && stack[stack.length - 1] < x) next.set(stack.pop(), x);
    stack.push(x);
  }
  return nums1.map((x) => (next.has(x) ? next.get(x) : -1));
};

module.exports = { nextGreaterElement };
