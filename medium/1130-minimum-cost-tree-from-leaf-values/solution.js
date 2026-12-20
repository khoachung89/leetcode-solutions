/**
 * @param {number[]} arr
 * @return {number}
 */
var mctFromLeafValues = function (arr) {
  // Decreasing stack: each leaf is removed by the smaller of its nearest
  // larger-or-equal neighbours, paying leaf * neighbour.
  let cost = 0;
  const stack = [Infinity]; // sentinel: a "neighbour" that is never chosen
  for (const a of arr) {
    while (stack[stack.length - 1] <= a) {
      const mid = stack.pop();
      cost += mid * Math.min(stack[stack.length - 1], a);
    }
    stack.push(a);
  }
  // What is left is decreasing; each one merges with its left neighbour.
  while (stack.length > 2) cost += stack.pop() * stack[stack.length - 1];
  return cost;
};

module.exports = { mctFromLeafValues };
