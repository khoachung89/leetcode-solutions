/**
 * @param {number[]} nums
 * @return {number[]}
 */
var mergeAdjacent = function (nums) {
  const stack = []; // no two neighbours in the stack are ever equal
  for (const x of nums) {
    stack.push(x);
    // the top pair is the leftmost equal pair of the whole array
    while (stack.length >= 2 && stack[stack.length - 1] === stack[stack.length - 2]) {
      stack.pop();
      stack[stack.length - 1] *= 2;
    }
  }
  return stack;
};

module.exports = { mergeAdjacent };
