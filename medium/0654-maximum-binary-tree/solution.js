const { TreeNode } = require("../../tools/js/structures");

/**
 * @param {number[]} nums
 * @return {TreeNode}
 */
var constructMaximumBinaryTree = function (nums) {
  // Monotonic stack of nodes with decreasing values (the current right spine).
  const stack = [];
  for (const x of nums) {
    const node = new TreeNode(x);
    let last = null;
    // Smaller nodes on the spine end up in the new node's left subtree.
    while (stack.length && stack[stack.length - 1].val < x) last = stack.pop();
    node.left = last;
    if (stack.length) stack[stack.length - 1].right = node; // hangs right of the first bigger one
    stack.push(node);
  }
  return stack.length ? stack[0] : null;
};

module.exports = { constructMaximumBinaryTree };
