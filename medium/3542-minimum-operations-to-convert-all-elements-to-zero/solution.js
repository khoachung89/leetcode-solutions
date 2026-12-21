/**
 * @param {number[]} nums
 * @return {number}
 */
var minOperations = function (nums) {
  const stack = []; // strictly increasing values still "open"
  let ops = 0;
  for (const x of nums) {
    while (stack.length > 0 && stack[stack.length - 1] > x) stack.pop();
    if (x > 0 && (stack.length === 0 || stack[stack.length - 1] < x)) {
      ops++;
      stack.push(x);
    }
  }
  return ops;
};

module.exports = { minOperations };
