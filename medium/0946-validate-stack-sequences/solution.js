/**
 * @param {number[]} pushed
 * @param {number[]} popped
 * @return {boolean}
 */
var validateStackSequences = function (pushed, popped) {
  const stack = [];
  let j = 0; // next value of popped we are waiting for
  for (const x of pushed) {
    stack.push(x);
    // Pop greedily while the top is the value that must leave next.
    while (stack.length && j < popped.length && stack[stack.length - 1] === popped[j]) {
      stack.pop();
      j++;
    }
  }
  return j === popped.length;
};

module.exports = { validateStackSequences };
