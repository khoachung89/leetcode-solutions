const { ListNode } = require("../../tools/js/structures");

/**
 * @param {ListNode} head
 * @return {number[]}
 */
var nextLargerNodes = function (head) {
  const vals = [];
  for (let node = head; node; node = node.next) vals.push(node.val);
  const ans = new Array(vals.length).fill(0);
  const stack = []; // indices still waiting for a larger value; their values decrease
  for (let i = 0; i < vals.length; i++) {
    while (stack.length && vals[stack[stack.length - 1]] < vals[i]) ans[stack.pop()] = vals[i];
    stack.push(i);
  }
  return ans;
};

module.exports = { nextLargerNodes };
