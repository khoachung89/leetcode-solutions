const { TreeNode } = require("../../tools/js/structures");

/**
 * @param {TreeNode} root
 * @return {number[]}
 */
var preorderTraversal = function (root) {
  const result = [];
  const stack = root ? [root] : [];
  while (stack.length) {
    const node = stack.pop();
    result.push(node.val); // visit the node first
    // push right before left so the left subtree is popped first
    if (node.right) stack.push(node.right);
    if (node.left) stack.push(node.left);
  }
  return result;
};

module.exports = { preorderTraversal };
