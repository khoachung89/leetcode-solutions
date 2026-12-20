const { TreeNode } = require("../../tools/js/structures");

/**
 * @param {TreeNode} root
 * @return {TreeNode}
 */
var increasingBST = function (root) {
  const dummy = new TreeNode(0);
  let tail = dummy; // last node placed on the right-leaning chain
  const stack = [];
  let node = root;
  // Iterative in-order traversal: nodes come out in increasing order.
  while (stack.length || node) {
    while (node) {
      stack.push(node);
      node = node.left;
    }
    node = stack.pop();
    node.left = null; // its left subtree is already on the chain
    tail.right = node;
    tail = node;
    node = node.right;
  }
  return dummy.right;
};

module.exports = { increasingBST };
