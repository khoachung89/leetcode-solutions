/**
 * @param {number[]} arr
 * @return {number}
 */
var maxChunksToSorted = function (arr) {
  const stack = []; // maximum of each chunk so far, non-decreasing from bottom to top
  for (const x of arr) {
    if (stack.length === 0 || x >= stack[stack.length - 1]) {
      stack.push(x); // x can start a chunk of its own
    } else {
      // x must join every chunk whose maximum is larger than x; merge them.
      const top = stack.pop();
      while (stack.length > 0 && stack[stack.length - 1] > x) stack.pop();
      stack.push(top);
    }
  }
  return stack.length;
};

module.exports = { maxChunksToSorted };
