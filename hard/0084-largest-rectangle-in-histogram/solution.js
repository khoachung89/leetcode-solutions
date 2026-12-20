/**
 * @param {number[]} heights
 * @return {number}
 */
var largestRectangleArea = function (heights) {
  const stack = []; // indices of bars with increasing heights
  let best = 0;
  const n = heights.length;
  for (let i = 0; i <= n; i++) {
    const h = i < n ? heights[i] : 0; // a final bar of height 0 flushes the stack
    while (stack.length && heights[stack[stack.length - 1]] >= h) {
      const height = heights[stack.pop()];
      // the popped bar extends from just after the new stack top to i - 1
      const left = stack.length ? stack[stack.length - 1] : -1;
      best = Math.max(best, height * (i - left - 1));
    }
    stack.push(i);
  }
  return best;
};

module.exports = { largestRectangleArea };
